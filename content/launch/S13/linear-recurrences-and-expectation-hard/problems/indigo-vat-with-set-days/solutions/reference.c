#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long ull;
#define MOD 998244353ULL
#define LIMIT (8 * MOD * MOD)

static void add_to(ull* sum, ull product) {
    *sum += product;
    if (*sum >= LIMIT) *sum -= LIMIT;
}

/* Replaces the last k codes by the last k codes `days` days later. */
static void advance_days(int k, const ull* rule, ull* window, long long days) {
    ull* poly = (ull*)calloc(k, sizeof(ull));
    ull* wide = (ull*)calloc(2 * k, sizeof(ull));
    poly[0] = 1;
    int bit = 0;
    while ((days >> bit) > 1) bit++;
    for (; bit >= 0; bit--) {
        int shift = days >> bit & 1;
        memset(wide, 0, 2 * k * sizeof(ull));
        for (int i = 0; i < k; i++)
            if (poly[i])
                for (int j = 0; j < k; j++) add_to(&wide[i + j + shift], poly[i] * poly[j]);
        for (int i = 2 * k - 1; i >= k; i--) {
            ull top = wide[i] % MOD;
            if (top)
                for (int j = 1; j <= k; j++) add_to(&wide[i - j], top * rule[j - 1]);
        }
        for (int i = 0; i < k; i++) poly[i] = wide[i] % MOD;
    }
    ull* codes = wide;
    for (int i = 0; i < k; i++) codes[i] = window[i];
    for (int n = k; n < 2 * k - 1; n++) {
        ull sum = 0;
        for (int j = 1; j <= k; j++) add_to(&sum, rule[j - 1] * codes[n - j]);
        codes[n] = sum % MOD;
    }
    for (int i = 0; i < k; i++) {
        ull sum = 0;
        for (int j = 0; j < k; j++) add_to(&sum, poly[j] * codes[i + j]);
        window[i] = sum % MOD;
    }
    free(poly);
    free(wide);
}

/* On day days[i] the code is set to values[i], days increasing. Returns the code of day d. */
ull vat_on_day(int k, const ull* rule, const ull* first, int m, const long long* days, const ull* values, long long d) {
    if (d <= k) return first[d - 1];
    ull* window = (ull*)malloc(k * sizeof(ull));
    memcpy(window, first, k * sizeof(ull));
    long long today = k;
    for (int i = 0; i < m; i++) {
        advance_days(k, rule, window, days[i] - today);
        window[k - 1] = values[i];
        today = days[i];
    }
    advance_days(k, rule, window, d - today);
    ull answer = window[k - 1];
    free(window);
    return answer;
}

int main(void) {
    int k, m;
    long long d, days[10];
    ull rule[400], first[400], values[10];
    if (scanf("%d %d %lld", &k, &m, &d) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%llu", &rule[i]);
    for (int i = 0; i < k; i++) scanf("%llu", &first[i]);
    for (int i = 0; i < m; i++) scanf("%lld %llu", &days[i], &values[i]);
    printf("%llu\n", vat_on_day(k, rule, first, m, days, values, d));
    return 0;
}
