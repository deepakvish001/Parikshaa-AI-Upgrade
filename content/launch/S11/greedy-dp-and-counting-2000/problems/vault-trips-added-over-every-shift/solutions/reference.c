#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* Return the money carried, added over all shifts, modulo 1000000007. */
long long total_carried(long long c, const long long* a, int n) {
    static long long value[400005], count[400005];
    int head = 200001, tail = 200001;
    long long offset = 0, total = 0;
    for (int i = 0; i < n; i++) {
        head--;
        value[head] = -offset;
        count[head] = 1;
        offset += a[i];
        long long moved = 0, many = 0;
        while (tail > head && value[tail - 1] + offset > c) {
            tail--;
            moved += (value[tail] + offset - c) * count[tail];
            many += count[tail];
        }
        if (many) {
            value[tail] = c - offset;
            count[tail] = many;
            tail++;
        }
        many = 0;
        while (head < tail && value[head] + offset < 0) {
            moved -= (value[head] + offset) * count[head];
            many += count[head];
            head++;
        }
        if (many) {
            head--;
            value[head] = -offset;
            count[head] = many;
        }
        total = (total + moved % MOD * (n - i)) % MOD;
    }
    return total;
}

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", total_carried(c, a, n));
    free(a);
    return 0;
}
