#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int enough(long long c, long long s, int n, const int* demand) {
    long long sold = 0;
    for (long long day = 1; day <= n; day++) {
        long long stale = (day - s) * c;
        if (stale > sold) sold = stale;
        sold += demand[day - 1];
        if (sold > day * c) return 0;
    }
    return 1;
}

long long smallest_batch(int n, int s, const int* demand) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) if (demand[i] > high) high = demand[i];
    while (low < high) {
        long long mid = (low + high) / 2;
        if (enough(mid, s, n, demand)) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    static int demand[100005];
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &demand[i]);
    printf("%lld\n", smallest_batch(n, s, demand));
    return 0;
}
