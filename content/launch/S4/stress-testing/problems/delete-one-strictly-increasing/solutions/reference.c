#include <stdio.h>
#include <stdlib.h>

/* 1 if the line stays strictly increasing without position skip (0-based) */
static int increasing_without(const long long *a, int n, int skip) {
    long long last = -1;
    for (int k = 0; k < n; k++) {
        if (k == skip) continue;
        if (a[k] <= last) return 0;
        last = a[k];
    }
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int bad = -1;
    for (int i = 0; i + 1 < n; i++) {
        if (a[i] >= a[i + 1]) {
            bad = i;
            break;
        }
    }
    if (bad == -1) printf("YES 1\n");
    else if (increasing_without(a, n, bad)) printf("YES %d\n", bad + 1);
    else if (increasing_without(a, n, bad + 1)) printf("YES %d\n", bad + 2);
    else printf("NO\n");
    free(a);
    return 0;
}
