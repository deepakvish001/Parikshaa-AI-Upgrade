#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* road i + 1 joins u[i] and v[i]; kind[j - 1] is junction j. Writes the road and the pairs. */
void worst_road(int n, int m, const char* kind, const int* u, const int* v, int* worst, long long* lost) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    for (int j = 0; j <= n; j++) head[j] = -1;
    int used = 0;
    for (int i = 0; i < m; i++) {
        to[used] = v[i]; nxt[used] = head[u[i]]; head[u[i]] = used++;
        to[used] = u[i]; nxt[used] = head[v[i]]; head[v[i]] = used++;
    }
    int* a = (int*)calloc(7 * (n + 1), sizeof(int));
    int *order = a, *low = a + (n + 1), *ks = a + 2 * (n + 1), *ss = a + 3 * (n + 1);
    int *came = a + 4 * (n + 1), *par = a + 5 * (n + 1), *stack = a + 6 * (n + 1);
    long long allK = 0, allS = 0, best = 0;
    for (int j = 1; j <= n; j++) {
        ks[j] = kind[j - 1] == 'K';
        ss[j] = kind[j - 1] == 'S';
        allK += ks[j];
        allS += ss[j];
    }
    int clock = 1, road = 0, size = 1;
    order[1] = low[1] = 1;
    stack[0] = 1;
    while (size > 0) {
        int x = stack[size - 1];
        int e = head[x];
        if (e >= 0) {
            head[x] = nxt[e];
            int y = to[e], i = e / 2 + 1;
            if (i == came[x]) continue;
            if (order[y]) {
                if (order[y] < low[x]) low[x] = order[y];
            } else {
                order[y] = low[y] = ++clock;
                came[y] = i;
                par[y] = x;
                stack[size++] = y;
            }
            continue;
        }
        size--;
        if (size > 0) {
            int p = par[x];
            if (low[x] < low[p]) low[p] = low[x];
            ks[p] += ks[x];
            ss[p] += ss[x];
            long long pairs = 0;
            if (low[x] > order[p]) pairs = ks[x] * (allS - ss[x]) + (allK - ks[x]) * ss[x];
            if (pairs > best || (pairs == best && pairs > 0 && came[x] < road)) {
                best = pairs;
                road = came[x];
            }
        }
    }
    *worst = road;
    *lost = best;
    free(head);
    free(nxt);
    free(to);
    free(a);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* kind = (char*)malloc(n + 1);
    scanf("%s", kind);
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int road;
    long long pairs;
    worst_road(n, m, kind, u, v, &road, &pairs);
    printf("%d %lld\n", road, pairs);
    free(kind);
    free(u);
    free(v);
    return 0;
}
