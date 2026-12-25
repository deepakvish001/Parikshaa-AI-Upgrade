#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of allowed ways modulo 10^9 + 7. */
long long count_splits(int n, const int* a) {
    const long long mod = 1000000007LL;
    int* at = (int*)malloc(n * sizeof(int));
    long long* own = (long long*)malloc(n * sizeof(long long));
    long long* equal = (long long*)malloc(n * sizeof(long long));
    long long* prefix = (long long*)calloc(n + 2, sizeof(long long));
    int size = 0;
    prefix[1] = 1;
    long long ways = 1, held = 0;
    for (int r = 0; r < n; r++) {
        int value = a[r];
        while (size > 0 && a[at[size - 1]] < value) {
            size--;
            held = (held - own[size] + mod) % mod;
        }
        long long same = ways;
        if (size > 0 && a[at[size - 1]] == value) same = (same + equal[size - 1]) % mod;
        at[size] = r;
        own[size] = ways;
        equal[size] = same;
        size++;
        held = (held + ways) % mod;
        int low = 0, high = size - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (a[at[mid]] > value) low = mid + 1;
            else high = mid;
        }
        int after = low > 0 ? at[low - 1] + 1 : 0;
        ways = (held + prefix[r + 1] - prefix[after] - same + 2 * mod) % mod;
        prefix[r + 2] = (prefix[r + 1] + ways) % mod;
    }
    free(at);
    free(own);
    free(equal);
    free(prefix);
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_splits(n, a));
    free(a);
    return 0;
}
