#include <stdio.h>
#include <stdlib.h>

/* The litre burnt on the km from t to t + 1 can be bought at any pump t - k + 1 .. t (the tank holds
   k litres), and at no other pump. So the cheapest trip pays, for every km t, the lowest price in that
   window. The deque is an int array with head and tail: pumps whose prices rise from front to back. */
long long cheapest_trip(const long long *c, int n, int k) {
    int *dq = (int *)malloc(sizeof(int) * n);
    int head = 0, tail = 0;
    long long total = 0;
    for (int t = 0; t < n; t++) {
        while (tail > head && c[dq[tail - 1]] >= c[t]) tail--;
        dq[tail++] = t;
        if (dq[head] <= t - k) head++; /* that pump is more than a full tank behind */
        total += c[dq[head]];
    }
    free(dq);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *c = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    printf("%lld\n", cheapest_trip(c, n, k));
    free(c);
    return 0;
}
