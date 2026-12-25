#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long places(const long long* upto, int n, long long total, long long x) {
    long long turns = x / n, at = x % n;
    if (at < 0) {
        at += n;
        turns--;
    }
    return turns * total + upto[at];
}
int last_arrival(int n, const long long* have, const long long* need) {
    long long* upto = (long long*)malloc(n * sizeof(long long));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += need[i];
        upto[i] = total;
    }
    int left = 0, right = n / 2;
    while (left < right) {
        int d = (left + right) / 2;
        long long low = -(1LL << 62), high = 1LL << 62, before = 0;
        for (int i = 0; i < n && low <= high; i++) {
            if (have[i] > 0) {
                long long a = places(upto, n, total, i - d - 1) - before;
                long long b = places(upto, n, total, i + d) - before - have[i];
                if (a > low) low = a;
                if (b < high) high = b;
            }
            before += have[i];
        }
        if (low <= high) right = d;
        else left = d + 1;
    }
    free(upto);
    return left;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* have = (long long*)malloc(n * sizeof(long long));
    long long* need = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &have[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &need[i]);
    printf("%d\n", last_arrival(n, have, need));
    free(have);
    free(need);
    return 0;
}
