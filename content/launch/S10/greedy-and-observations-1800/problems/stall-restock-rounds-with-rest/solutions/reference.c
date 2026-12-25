#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_rounds(int n, long long k, const long long* a) {
    long long most = 0, full = 0, total = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] > most) {
            most = a[i];
            full = 1;
        } else if (a[i] == most) {
            full++;
        }
    }
    long long rounds = (total + k - 1) / k;
    if (2 * most - 1 > rounds) rounds = 2 * most - 1;
    if (rounds == 2 * most - 1 && full > k) rounds++;
    return rounds;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", fewest_rounds(n, k, a));
    return 0;
}
