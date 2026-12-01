#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: prepare what you need from a here */
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int found = 0;   /* TODO: is some tray priced exactly x? */
        printf("%s\n", found ? "YES" : "NO");
    }
    free(a);
    return 0;
}
