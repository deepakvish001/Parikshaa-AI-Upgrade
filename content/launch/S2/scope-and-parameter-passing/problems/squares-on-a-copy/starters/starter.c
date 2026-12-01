#include <stdio.h>

static long long a[20000], b[20000];

/* Write the square of every a[i] into b[i]. a is const: do not change it. */
void squared_copy(const long long *a, long long *b, int n) {
    /* TODO: your code here */
}

void print_line(const long long *v, int n) {
    for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", v[i]);
    printf("\n");
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    print_line(a, n);
    squared_copy(a, b, n);
    print_line(b, n);
    print_line(a, n); /* prove that a did not change */
    return 0;
}
