#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long pow_mod(long long b, long long e, long long m) {
    long long r = 1 % m;
    for (; e; e >>= 1, b = b * b % m)
        if (e & 1) r = r * b % m;
    return r;
}

typedef struct {
    long long value, step;
} Baby;

static int by_value_then_step(const void* p, const void* q) {
    const Baby *x = p, *y = q;
    if (x->value != y->value) return x->value < y->value ? -1 : 1;
    return (x->step > y->step) - (x->step < y->step);
}

/* Smallest t >= 1 with x * a^t = y (mod m) for x on the pure loop, or 0 if there is none. */
static long long first_step(long long m, long long a, long long x, long long y) {
    static Baby table[40000];
    long long block = 1;
    while (block * block <= m) block++;
    long long value = y;
    for (long long j = 0; j < block; j++) {
        table[j].value = value;
        table[j].step = j;
        value = value * a % m;
    }
    qsort(table, block, sizeof(Baby), by_value_then_step);
    long long jump = pow_mod(a, block, m);
    value = x;
    for (long long i = 1; i <= block; i++) {
        value = value * jump % m;
        long long low = 0, high = block;
        while (low < high) {
            long long mid = (low + high) / 2;
            if (table[mid].value <= value) low = mid + 1;
            else high = mid;
        }
        if (low > 0 && table[low - 1].value == value) {
            long long t = i * block - table[low - 1].step;
            return x * pow_mod(a, t, m) % m == y ? t : 0;
        }
    }
    return 0;
}

/* Return how many minutes in 1..N the counter shows b. */
long long count_shows(long long m, long long a, long long b, long long N) {
    long long x = 1 % m, total = 0;
    for (long long i = 0; i < N && i < 30; i++) {
        x = x * a % m;
        if (x == b) total++;
    }
    long long left = N - 30;
    if (left <= 0) return total;
    long long t = first_step(m, a, x, b);
    if (t > 0 && t <= left) {
        long long length = first_step(m, a, x, x);
        total += (left - t) / length + 1;
    }
    return total;
}

int main(void) {
    long long m, a, b, N;
    if (scanf("%lld %lld %lld %lld", &m, &a, &b, &N) != 4) return 0;
    printf("%lld\n", count_shows(m, a, b, N));
    return 0;
}
