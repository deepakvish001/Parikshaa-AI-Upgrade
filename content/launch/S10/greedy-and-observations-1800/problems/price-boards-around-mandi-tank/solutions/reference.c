#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest possible sum of gaps around the ring. */
long long least_gaps(int n, const int* l, const int* r) {
    int s = 0;
    for (int i = 1; i < n; i++)
        if (l[i] > l[s]) s = i;
    int price = l[s];
    long long total = 0;
    for (int t = 1; t < n; t++) {
        int i = (s + t) % n;
        int nxt = price < l[i] ? l[i] : price;
        if (nxt > r[i]) nxt = r[i];
        total += nxt > price ? nxt - price : price - nxt;
        price = nxt;
    }
    return total + (price > l[s] ? price - l[s] : l[s] - price);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", least_gaps(n, l, r));
    return 0;
}
