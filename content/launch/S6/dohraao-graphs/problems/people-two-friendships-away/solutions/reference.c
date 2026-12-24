#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_suggestions(int n, int m, const int* eu, const int* ev, int s) {
    int* mark = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) mark[i] = -1;
    mark[s] = 0;
    for (int i = 0; i < m; i++) {
        if (eu[i] == s) mark[ev[i]] = 1;
        if (ev[i] == s) mark[eu[i]] = 1;
    }
    int total = 0;
    for (int i = 0; i < m; i++) {
        int u = eu[i], v = ev[i];
        if (mark[u] == 1 && mark[v] < 0) {
            mark[v] = 2;
            total++;
        } else if (mark[v] == 1 && mark[u] < 0) {
            mark[u] = 2;
            total++;
        }
    }
    free(mark);
    return total;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* eu = (int*)malloc((m + 1) * sizeof(int));
    int* ev = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    printf("%d\n", count_suggestions(n, m, eu, ev, s));
    free(eu);
    free(ev);
    return 0;
}
