#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_offers(int n, int k, const int* gain, const int* rest) {
    static long long used[2001], free_row[2001], new_used[2001], new_free[2001];
    for (int round = 0; round < k; round++) {
        new_used[n] = 0;
        new_free[n] = 0;
        for (int i = n - 1; i >= 0; i--) {
            int later = i + rest[i] + 1;
            if (later > n) later = n;
            long long a = gain[i] + used[later];
            long long b = gain[i] + (free_row[later] > used[i + 1] ? free_row[later] : used[i + 1]);
            new_used[i] = a > new_used[i + 1] ? a : new_used[i + 1];
            new_free[i] = b > new_free[i + 1] ? b : new_free[i + 1];
        }
        for (int i = 0; i <= n; i++) {
            used[i] = new_used[i];
            free_row[i] = new_free[i];
        }
    }
    return free_row[0];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    static int gain[2000], rest[2000];
    for (int i = 0; i < n; i++) scanf("%d", &gain[i]);
    for (int i = 0; i < n; i++) scanf("%d", &rest[i]);
    printf("%lld\n", best_offers(n, k, gain, rest));
    return 0;
}
