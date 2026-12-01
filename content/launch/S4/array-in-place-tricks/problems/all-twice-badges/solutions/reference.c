#include <stdio.h>
#include <stdlib.h>

static int a[100000];
static int twice[50001];

static int cmp_int(const void *x, const void *y) {
    int p = *(const int *)x, q = *(const int *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* Card v owns index v - 1: negative after its first scan. Read every card with abs(). */
    int k = 0;
    for (int i = 0; i < n; i++) {
        int v = abs(a[i]);
        if (a[v - 1] < 0) twice[k++] = v;
        else a[v - 1] = -a[v - 1];
    }
    qsort(twice, k, sizeof(int), cmp_int);
    for (int j = 0; j < k; j++) printf(j ? " %d" : "%d", twice[j]);
    if (k == 0) printf("NONE");
    printf("\n");
    return 0;
}
