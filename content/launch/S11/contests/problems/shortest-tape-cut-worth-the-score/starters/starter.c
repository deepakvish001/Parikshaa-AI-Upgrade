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
    /* TODO: your code here */
    *start = 0;
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
