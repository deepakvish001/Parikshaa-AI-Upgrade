#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_ink_cost(int n, int k, const int* a, const long long* w) {
    static long long stored[100005];
    const long long INF = 1LL << 61;
    for (int i = 1; i <= k; i++) stored[i] = INF;
    stored[0] = 0;
    long long offset = 0, cheapest = 0;
    int last = 0;
    for (int i = 0; i < n; i++) {
        int colour = a[i];
        if (colour == last) continue;
        long long price = w[colour - 1];
        long long keep = stored[colour] >= INF ? INF : stored[colour] + offset;
        offset += price;
        stored[colour] = INF;
        long long value = keep < cheapest + price ? keep : cheapest + price;
        stored[last] = value - offset;
        cheapest = value;
        last = colour;
    }
    return cheapest;
}

int main(void) {
    static int a[100005];
    static long long w[100005];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    for (int i = 0; i < k; i++) if (scanf("%lld", &w[i]) != 1) return 0;
    printf("%lld\n", min_ink_cost(n, k, a, w));
    return 0;
}
