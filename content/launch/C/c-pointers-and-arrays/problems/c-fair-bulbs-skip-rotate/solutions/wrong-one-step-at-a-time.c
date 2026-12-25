#include <stdio.h>
#include <stdlib.h>

static void flip(int *first, int len, int d) {
    for (int i = 0, j = len - 1; i < j; i++, j--) {
        int *x = first + (long long)i * d;
        int *y = first + (long long)j * d;
        int t = *x;
        *x = *y;
        *y = t;
    }
}

void spin(int *first, int m, int d, long long k) {
    long long r = k % m;
    if (r < 0) r += m;
    if (r == 0) return;
    for (long long t = 0; t < r; t++) {
        int carry = first[(long long)(m - 1) * d];
        for (int i = 0; i < m; i++) {
            int keep = first[(long long)i * d];
            first[(long long)i * d] = carry;
            carry = keep;
        }
    }
}

int main(void) {
    static int a[100000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    while (q--) {
        int s, d, m;
        long long k;
        if (scanf("%d %d %d %lld", &s, &d, &m, &k) != 4) return 0;
        spin(a + s - 1, m, d, k);
    }
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
