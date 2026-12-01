#include <stdio.h>
#include <stdlib.h>

/* A stretch l..r is bookended when h[l] = h[r] = max(h[l..r]). Walk r from left to right with a stack
   of (height, count): heights strictly falling from bottom to top, count = how many masts of that height
   can still be a left end. The total reaches n(n + 1) / 2 = 5000050000: long long. */
long long bookend_stretches(const int *h, int n) {
    int *st_h = malloc(sizeof(int) * n);
    long long *st_c = malloc(sizeof(long long) * n);
    int top = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x = h[i];
        while (top > 0 && st_h[top - 1] < x) top--;
        if (top > 0 && st_h[top - 1] == x) {
            st_c[top - 1]++;
        } else {
            st_h[top] = x;
            st_c[top] = 1;
            top++;
        }
        total += st_c[top - 1];
    }
    free(st_h);
    free(st_c);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *h = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", bookend_stretches(h, n));
    free(h);
    return 0;
}
