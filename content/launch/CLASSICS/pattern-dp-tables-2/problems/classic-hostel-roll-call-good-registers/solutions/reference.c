#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* days[i] is a number of nights. Writes the count of clean records for each into answer, modulo 998244353. */
void count_records(int q, const int* days, long long* answer) {
    const long long mod = 998244353;
    int top = 0;
    for (int i = 0; i < q; i++)
        if (days[i] > top) top = days[i];
    long long* total = (long long*)malloc(sizeof(long long) * (top + 1));
    long long a = 1, b = 0, c = 0, d = 0, e = 0, f = 0;
    for (int night = 0; night <= top; night++) {
        total[night] = (a + b + c + d + e + f) % mod;
        long long clean = a + b + c;
        long long missed = d + e + f;
        f = e;
        e = d;
        d = (clean + missed) % mod;
        c = b;
        b = a;
        a = clean % mod;
    }
    for (int i = 0; i < q; i++) answer[i] = total[days[i]];
    free(total);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* days = (int*)malloc(sizeof(int) * q);
    long long* answer = (long long*)malloc(sizeof(long long) * q);
    for (int i = 0; i < q; i++)
        if (scanf("%d", &days[i]) != 1) return 0;
    count_records(q, days, answer);
    for (int i = 0; i < q; i++) printf("%lld%c", answer[i], i + 1 < q ? ' ' : '\n');
    free(days);
    free(answer);
    return 0;
}
