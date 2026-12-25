#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_clips(const char* show, int k, int m, char** jingles) {
    int cap = 1;
    for (int i = 0; i < m; i++) cap += strlen(jingles[i]);
    int* go = (int*)calloc((size_t)26 * cap, sizeof(int));
    int* shortest = (int*)calloc(cap, sizeof(int));
    int size = 1;
    for (int i = 0; i < m; i++) {
        int u = 0, length = strlen(jingles[i]);
        for (const char* p = jingles[i]; *p; p++) {
            int slot = 26 * u + *p - 'a';
            if (!go[slot]) go[slot] = size++;
            u = go[slot];
        }
        shortest[u] = length;
    }
    int* fail = (int*)calloc(size, sizeof(int));
    int* order = (int*)calloc(size, sizeof(int));
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        for (int c = 0; c < 26; c++) {
            int v = go[26 * u + c];
            if (v) {
                fail[v] = u ? go[26 * fail[u] + c] : 0;
                if (shortest[fail[v]]) shortest[v] = shortest[fail[v]];
                order[tail++] = v;
            } else if (u) {
                go[26 * u + c] = go[26 * fail[u] + c];
            }
        }
    }
    int n = strlen(show);
    int* first = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) first[i] = n;
    int u = 0;
    for (int end = 0; end < n; end++) {
        u = go[26 * u + show[end] - 'a'];
        if (shortest[u]) {
            int start = end - shortest[u] + 1;
            if (end < first[start]) first[start] = end;
        }
    }
    int* jump = (int*)malloc((n + 2) * sizeof(int));
    int* twice = (int*)malloc((n + 2) * sizeof(int));
    int* pos = (int*)malloc(n * sizeof(int));
    jump[n] = jump[n + 1] = n + 1;
    int best = n;
    for (int l = n - 1; l >= 0; l--) {
        if (first[l] < best) best = first[l];
        jump[l] = best < n ? best + 1 : n + 1;
        pos[l] = l;
    }
    for (int left = k; left > 0;) {
        if (left & 1)
            for (int l = 0; l < n; l++) pos[l] = jump[pos[l]];
        left >>= 1;
        if (left > 0) {
            for (int x = 0; x < n + 2; x++) twice[x] = jump[jump[x]];
            int* swap = jump;
            jump = twice;
            twice = swap;
        }
    }
    long long total = 0;
    for (int l = 0; l < n; l++)
        if (pos[l] <= n) total += n - pos[l] + 1;
    return total;
}

static char show[100005], buffer[100005];

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d %100000s", &n, &m, &k, show) != 4) return 0;
    char** jingles = (char**)malloc(m * sizeof(char*));
    for (int i = 0; i < m; i++) {
        if (scanf("%100000s", buffer) != 1) return 0;
        jingles[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(jingles[i], buffer);
    }
    printf("%lld\n", count_clips(show, k, m, jingles));
    return 0;
}
