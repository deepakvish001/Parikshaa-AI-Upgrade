#include <stdio.h>

static int two[100000], three[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Split every score into core * 2^a * 3^b, where the core has no factor 2 or 3. */
    long long core = 0;
    int ok = 1, big2 = 0, big3 = 0;
    for (int i = 0; i < n; i++) {
        long long v;
        scanf("%lld", &v);
        int a = 0, b = 0;
        while (v % 2 == 0) { v /= 2; a++; }
        while (v % 3 == 0) { v /= 3; b++; }
        two[i] = a;
        three[i] = b;
        if (a > big2) big2 = a;
        if (b > big3) big3 = b;
        if (i == 0) core = v;
        else if (v != core) ok = 0;
    }
    if (!ok) {
        printf("-1\n");
        return 0;
    }
    /* Raise every a to the largest a and every b to the largest b. */
    long long runs = 0;
    for (int i = 0; i < n; i++) runs += (big2 - two[i]) + (big3 - three[i]);
    printf("%lld\n", runs);
    return 0;
}
