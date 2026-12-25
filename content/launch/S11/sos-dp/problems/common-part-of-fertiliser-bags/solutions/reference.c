#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_bases(int m, const int* a, int n) {
    int size = 1 << m;
    int* common = (int*)malloc(size * sizeof(int));
    for (int v = 0; v < size; v++) common[v] = -1;
    for (int i = 0; i < n; i++) common[a[i]] = a[i];
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (!(v >> b & 1)) common[v] &= common[v | (1 << b)];
    int total = 0;
    for (int v = 0; v < size; v++) total += common[v] == v;
    free(common);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_bases(m, a, n));
    free(a);
    return 0;
}
