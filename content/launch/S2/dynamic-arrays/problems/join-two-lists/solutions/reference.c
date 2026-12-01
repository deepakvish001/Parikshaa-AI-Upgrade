#include <stdio.h>

static long long a[60000], b[30000];

/* Copy the m values of b, in order, to the end of a. *n is the size of a; it grows by m. */
void append_all(long long *a, int *n, const long long *b, int m) {
    for (int i = 0; i < m; i++) {
        a[*n] = b[i];
        (*n)++;
    }
}

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    scanf("%d", &m);
    for (int i = 0; i < m; i++) scanf("%lld", &b[i]);
    append_all(a, &n, b, m);
    printf("%d\n", n);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", a[i]);
    }
    putchar('\n');
    return 0;
}
