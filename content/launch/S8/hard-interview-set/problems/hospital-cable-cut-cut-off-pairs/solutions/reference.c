#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long worst_cut(int n, const char* kind, int m, const int (*cables)[2]) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * m + 2, sizeof(int));
    int* to = (int*)calloc(2 * m + 2, sizeof(int));
    int slot = 2;
    for (int i = 0; i < m; i++)
        for (int k = 0; k < 2; k++) {
            to[slot] = cables[i][1 - k];
            next[slot] = head[cables[i][k]];
            head[cables[i][k]] = slot++;
        }
    long long* w = (long long*)calloc(n + 1, sizeof(long long));
    long long* l = (long long*)calloc(n + 1, sizeof(long long));
    long long wards = 0, labs = 0, best = 0;
    for (int i = 0; i < n; i++) {
        w[i + 1] = kind[i] == 'W';
        l[i + 1] = kind[i] == 'L';
        wards += w[i + 1];
        labs += l[i + 1];
    }
    int* index = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* came = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)calloc(n + 1, sizeof(int));
    int* work = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) at[i] = head[i];
    int depth = 1, clock = 1;
    work[0] = 1;
    index[1] = low[1] = 1;
    while (depth > 0) {
        int x = work[depth - 1];
        if (at[x]) {
            int e = at[x], y = to[e];
            at[x] = next[e];
            if ((e ^ 1) == came[x]) continue;
            if (!index[y]) {
                index[y] = low[y] = ++clock;
                came[y] = e;
                work[depth++] = y;
            } else if (index[y] < low[x]) {
                low[x] = index[y];
            }
            continue;
        }
        if (--depth == 0) break;
        int p = work[depth - 1];
        if (low[x] < low[p]) low[p] = low[x];
        if (low[x] > index[p]) {
            long long lost = w[x] * (labs - l[x]) + (wards - w[x]) * l[x];
            if (lost > best) best = lost;
        }
        w[p] += w[x];
        l[p] += l[x];
    }
    return best;
}

int main(void) {
    int n, m;
    static char kind[30005];
    if (scanf("%d %d %30004s", &n, &m, kind) != 3) return 0;
    int (*cables)[2] = malloc(m * sizeof(*cables));
    for (int i = 0; i < m; i++) scanf("%d %d", &cables[i][0], &cables[i][1]);
    printf("%lld\n", worst_cut(n, kind, m, (const int(*)[2])cables));
    return 0;
}
