#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Sari i has border colours u[i], v[i] and fabric f[i]. Write the ring (1-based) and return 1, or return 0. */
int border_ring(int n, int m, const int* u, const int* v, const int* f, int* order) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int u[40000], v[40000], f[40000], order[40000];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &f[i]);
    /* solve and print */
    return 0;
}
