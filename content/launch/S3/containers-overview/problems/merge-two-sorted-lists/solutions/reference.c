#include <stdio.h>
#include <stdlib.h>

/* 2 arrays and 2 indexes. Each step prints the smaller front number and moves that index. */
int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)(n + 1));
    int *b = malloc(sizeof(int) * (size_t)(m + 1));
    for (int k = 0; k < n; k++)
        if (scanf("%d", &a[k]) != 1) return 0;
    for (int k = 0; k < m; k++)
        if (scanf("%d", &b[k]) != 1) return 0;
    char *out = malloc((size_t)(n + m) * 13 + 2);
    size_t len = 0;
    int i = 0, j = 0;
    while (i < n || j < m) {
        int x;
        /* Take from a when b is used up, or when both have numbers and a's is not bigger. */
        if (j == m || (i < n && a[i] <= b[j])) x = a[i++];
        else x = b[j++];
        len += (size_t)sprintf(out + len, (i < n || j < m) ? "%d " : "%d\n", x);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    free(b);
    return 0;
}
