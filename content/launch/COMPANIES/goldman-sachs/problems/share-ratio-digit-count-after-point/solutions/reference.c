#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_digit(int p, int q, int d, long long k) {
    int *first = malloc(sizeof(int) * q);
    int *pre = malloc(sizeof(int) * (q + 2));
    for (int j = 0; j < q; j++) first[j] = -1;
    pre[0] = 0;
    int r = p % q;
    int i = 0;
    while (i < k && first[r] < 0) {
        first[r] = i;
        int digit = r * 10 / q;
        pre[i + 1] = pre[i] + (digit == d ? 1 : 0);
        r = r * 10 % q;
        i++;
    }
    if (i == k) return pre[i];
    int start = first[r];
    long long full = (k - start) / (i - start);
    int rest = (int)((k - start) % (i - start));
    long long cycle = pre[i] - pre[start];
    return full * cycle + pre[start + rest];
}

int main(void) {
    int p, q, d;
    long long k;
    if (scanf("%d %d %d %lld", &p, &q, &d, &k) != 4) return 0;
    printf("%lld\n", count_digit(p, q, d, k));
    return 0;
}
