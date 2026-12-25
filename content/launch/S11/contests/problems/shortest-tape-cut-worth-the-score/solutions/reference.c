#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int (*go)[26];
    int* fail;
    int* depth;
    long long* total;
} Machine;

static Machine build(int m, char** words, const long long* values, int reversed, int cap) {
    Machine a;
    a.go = calloc(cap, sizeof(*a.go));
    a.fail = calloc(cap, sizeof(int));
    a.depth = calloc(cap, sizeof(int));
    a.total = calloc(cap, sizeof(long long));
    int size = 1;
    for (int i = 0; i < m; i++) {
        int len = strlen(words[i]);
        int node = 0;
        for (int k = 0; k < len; k++) {
            int c = words[i][reversed ? len - 1 - k : k] - 'a';
            if (!a.go[node][c]) {
                a.depth[size] = a.depth[node] + 1;
                a.go[node][c] = size++;
            }
            node = a.go[node][c];
        }
        a.total[node] += values[i];
    }
    int* order = calloc(cap, sizeof(int));
    int tail = 1;
    for (int i = 0; i < tail; i++) {
        int node = order[i];
        for (int c = 0; c < 26; c++) {
            int next = a.go[node][c];
            if (next && a.depth[next] == a.depth[node] + 1) {
                a.fail[next] = node ? a.go[a.fail[node]][c] : 0;
                a.total[next] += a.total[a.fail[next]];
                order[tail++] = next;
            } else {
                a.go[node][c] = node ? a.go[a.fail[node]][c] : 0;
            }
        }
    }
    free(order);
    return a;
}

/* Returns the shortest length (or -1) and writes the 1-based start. */
int shortest_cut(int m, char** words, const long long* values, long long need, const char* tape, int* start) {
    int cap = 1;
    for (int i = 0; i < m; i++) cap += strlen(words[i]);
    Machine front = build(m, words, values, 0, cap);
    Machine back = build(m, words, values, 1, cap);
    int n = strlen(tape);
    int* ahead = malloc(n * sizeof(int));
    for (int i = n - 1, node = 0; i >= 0; i--) ahead[i] = node = back.go[node][tape[i] - 'a'];
    int* up[17];
    up[0] = back.fail;
    for (int j = 1; j < 17; j++) {
        up[j] = malloc(cap * sizeof(int));
        for (int x = 0; x < cap; x++) up[j][x] = up[j - 1][up[j - 1][x]];
    }
    int best = -1;
    long long worth = 0;
    int left = 0, state = 0;
    *start = 0;
    for (int right = 0; right < n; right++) {
        state = front.go[state][tape[right] - 'a'];
        worth += front.total[state];
        while (1) {
            int size = right - left + 1;
            if (size == 0) break;
            int node = ahead[left];
            if (back.depth[node] > size) {
                for (int j = 16; j >= 0; j--) {
                    if (back.depth[up[j][node]] > size) node = up[j][node];
                }
                node = back.fail[node];
            }
            if (worth - back.total[node] < need) break;
            worth -= back.total[node];
            left++;
            if (front.depth[state] > size - 1) state = front.fail[state];
        }
        int size = right - left + 1;
        if (worth >= need && (best < 0 || size < best)) {
            best = size;
            *start = left + 1;
        }
    }
    free(ahead);
    return best;
}

int main(void) {
    int m;
    long long need;
    if (scanf("%d %lld", &m, &need) != 2) return 0;
    char** words = malloc(m * sizeof(char*));
    long long* values = malloc(m * sizeof(long long));
    static char buffer[100005];
    for (int i = 0; i < m; i++) {
        scanf("%100000s %lld", buffer, &values[i]);
        words[i] = malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    scanf("%100000s", buffer);
    int start;
    int length = shortest_cut(m, words, values, need, buffer, &start);
    if (length < 0) printf("-1\n");
    else printf("%d %d\n", length, start);
    return 0;
}
