#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_in_song(int s, const int* a, const int* b, int m, char words[][1005]) {
    const int MOD = 1000000007;
    static int go[1005][26], own[1005], fail[1005], order[1005];
    int size = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (const char* p = words[i]; *p; p++) {
            int c = *p - 'a';
            if (!go[u][c]) go[u][c] = size++;
            u = go[u][c];
        }
        own[u]++;
    }
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        if (u) own[u] += own[fail[u]];
        for (int c = 0; c < 26; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order[tail++] = v;
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    int* ends = (int*)malloc((size_t)(s + 1) * size * sizeof(int));
    int* counts = (int*)malloc((size_t)(s + 1) * size * sizeof(int));
    for (int i = 1; i <= s; i++) {
        for (int x = 0; x < size; x++) {
            size_t here = (size_t)i * size + x;
            if (a[i] == 0) {
                ends[here] = go[x][b[i]];
                counts[here] = own[ends[here]];
            } else {
                size_t left = (size_t)a[i] * size + x;
                size_t right = (size_t)b[i] * size + ends[left];
                ends[here] = ends[right];
                counts[here] = (int)(((long long)counts[left] + counts[right]) % MOD);
            }
        }
    }
    return counts[(size_t)s * size] % MOD;
}

static char words[1000][1005];
static int a[1505], b[1505];

int main(void) {
    int s, m;
    if (scanf("%d %d", &s, &m) != 2) return 0;
    for (int i = 1; i <= s; i++) {
        char y[16];
        if (scanf("%d %15s", &a[i], y) != 2) return 0;
        b[i] = a[i] == 0 ? y[0] - 'a' : atoi(y);
    }
    for (int i = 0; i < m; i++)
        if (scanf("%1004s", words[i]) != 1) return 0;
    printf("%d\n", count_in_song(s, a, b, m, words));
    return 0;
}
