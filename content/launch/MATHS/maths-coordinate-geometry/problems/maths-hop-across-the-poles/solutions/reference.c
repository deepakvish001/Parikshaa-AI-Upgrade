#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pole i is at (a[i], b[i]). Writes the final spot into out_x and out_y. */
void final_spot(int n, long long x, long long y, long long k, const int* a, const int* b, long long* out_x, long long* out_y) {
    long long u = x, v = y;
    for (int i = 0; i < n; i++) {
        u = 2 * a[i] - u;
        v = 2 * b[i] - v;
    }
    if (n % 2 == 0) {
        *out_x = x + k * (u - x);
        *out_y = y + k * (v - y);
    } else {
        *out_x = k % 2 == 1 ? u : x;
        *out_y = k % 2 == 1 ? v : y;
    }
}

int main(void) {
    int n;
    long long k, x, y;
    if (scanf("%d %lld %lld %lld", &n, &k, &x, &y) != 4) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    long long u, v;
    final_spot(n, x, y, k, a, b, &u, &v);
    printf("%lld %lld\n", u, v);
    free(a);
    free(b);
    return 0;
}
