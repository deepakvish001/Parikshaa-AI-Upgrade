#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long kth_charge(int n, long long k, const int* w) {
    static int before[40005], after[40005], st[40005];
    int size = 0;
    for (int i = 0; i < n; i++) {
        after[i] = n;
        while (size > 0 && w[st[size - 1]] >= w[i]) after[st[--size]] = i;
        before[i] = size > 0 ? st[size - 1] : -1;
        st[size++] = i;
    }
    long long low = 1, high = 1;
    for (int i = 0; i < n; i++) {
        long long whole = (long long)w[i] * (after[i] - before[i] - 1);
        if (whole > high) high = whole;
    }
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long found = 0;
        for (int i = 0; i < n; i++) {
            long long a = i - before[i], b = after[i] - i;
            long long most = mid / w[i];
            if (most > a + b - 1) most = a + b - 1;
            found += most * (most + 1) / 2;
            if (most > a) found -= (most - a) * (most - a + 1) / 2;
            if (most > b) found -= (most - b) * (most - b + 1) / 2;
        }
        if (found >= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    static int w[40005];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", kth_charge(n, k, w));
    return 0;
}
