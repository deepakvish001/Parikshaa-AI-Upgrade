#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the sugar percent after n days. */
double sweetness(int v, int b, int x0, int c1, int c2, long long n) {
    double p = (double)b / v;
    double q = (double)(v - b) / v;
    double steady = (q * c1 + c2) / (1 + q);
    double x = steady + (x0 - steady) * pow(q, (double)(2 * (n / 2)));
    if (n % 2 == 1) x = q * x + p * c1;
    return x;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int v, b, x0, c1, c2;
        long long n;
        if (scanf("%d %d %d %d %d %lld", &v, &b, &x0, &c1, &c2, &n) != 6) break;
        printf("%.6f\n", sweetness(v, b, x0, c1, c2, n));
    }
    return 0;
}
