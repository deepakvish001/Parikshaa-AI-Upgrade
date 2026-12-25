#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long upto(long long m) {
    if (m < 0) return 0;
    long long c[4] = {m, 1, m + 1, 0};
    return c[m % 4];
}
/* evening i takes stalls l[i], l[i] + 2^s[i], ... up to r[i]. Write the q XOR codes into codes. */
void lucky_code(int q, const long long* l, const long long* r, const int* s, long long* codes) {
    for (int i = 0; i < q; i++) {
        int shift = s[i];
        long long count = ((r[i] - l[i]) >> shift) + 1;
        long long first = l[i] >> shift;
        long long high = upto(first + count - 1) ^ upto(first - 1);
        long long low = (count % 2 == 1) ? (l[i] & ((1LL << shift) - 1)) : 0;
        codes[i] = (high << shift) | low;
    }
}

int main(void) {
    static long long l[15000], r[15000], codes[15000];
    static int s[15000];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) scanf("%lld %lld %d", &l[i], &r[i], &s[i]);
    lucky_code(q, l, r, s, codes);
    for (int i = 0; i < q; i++) printf("%lld\n", codes[i]);
    return 0;
}
