#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Taxiway i goes from a[i] to b[i]. Return the largest number of crates, or -1. */
long long most_crates(int n, int k, const long long* crates, int r, const int* runways, int m, const int* a, const int* b) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc((m + 1) * sizeof(int));
    int* ptr = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[a[i]];
        head[a[i]] = i;
    }
    for (int i = 0; i <= n; i++) ptr[i] = head[i];
    char* has = calloc(n + 1, 1);
    for (int i = 0; i < r; i++) has[runways[i]] = 1;
    int* disc = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* block = malloc((n + 1) * sizeof(int));
    int* held = malloc(n * sizeof(int));
    int* st = malloc(n * sizeof(int));
    int* members = malloc(n * sizeof(int));
    for (int i = 0; i <= n; i++) block[i] = -1;
    long long(*best)[11] = malloc(n * sizeof(*best));
    long long none = -(1LL << 60);
    int clock = 0, count = 0, top = 0, kept = 0;
    for (int start = 1; start <= n; start++) {
        if (disc[start]) continue;
        disc[start] = low[start] = ++clock;
        held[kept++] = start;
        st[top++] = start;
        while (top > 0) {
            int u = st[top - 1], e = ptr[u];
            if (e >= 0) {
                ptr[u] = next[e];
                int v = b[e];
                if (!disc[v]) {
                    disc[v] = low[v] = ++clock;
                    held[kept++] = v;
                    st[top++] = v;
                } else if (block[v] < 0 && disc[v] < low[u]) low[u] = disc[v];
                continue;
            }
            top--;
            if (top > 0 && low[u] < low[st[top - 1]]) low[st[top - 1]] = low[u];
            if (low[u] != disc[u]) continue;
            int size = 0;
            while (1) {
                int x = held[--kept];
                block[x] = count;
                members[size++] = x;
                if (x == u) break;
            }
            long long gain = 0, end = none;
            for (int i = 0; i < size; i++) {
                gain += crates[members[i] - 1];
                if (has[members[i]]) end = 0;
            }
            for (int j = 0; j <= k; j++) best[count][j] = end;
            for (int i = 0; i < size; i++)
                for (int f = head[members[i]]; f >= 0; f = next[f])
                    if (block[b[f]] != count)
                        for (int j = 1; j <= k; j++)
                            if (best[block[b[f]]][j - 1] > best[count][j]) best[count][j] = best[block[b[f]]][j - 1];
            for (int j = 0; j <= k; j++) best[count][j] += gain;
            count++;
        }
    }
    long long answer = best[block[1]][k];
    return answer < 0 ? -1 : answer;
}

int main(void) {
    int n, m, k, r;
    if (scanf("%d %d %d %d", &n, &m, &k, &r) != 4) return 0;
    long long* crates = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &crates[i]);
    int* runways = malloc(r * sizeof(int));
    for (int i = 0; i < r; i++) scanf("%d", &runways[i]);
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", most_crates(n, k, crates, r, runways, m, a, b));
    return 0;
}
