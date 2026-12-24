#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long toran_ways(int n, long long m) {
    long long single = m, pair_end = 0;
    for (int flag = 2; flag <= n; flag++) {
        long long fresh = (single + pair_end) * (m - 1) % 1000000007;
        pair_end = single;
        single = fresh;
    }
    return (single + pair_end) % 1000000007;
}

int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    printf("%lld\n", toran_ways(n, m));
    return 0;
}
