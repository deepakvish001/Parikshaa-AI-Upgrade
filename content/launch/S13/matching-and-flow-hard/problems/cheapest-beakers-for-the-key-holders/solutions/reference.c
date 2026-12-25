#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* keys + 17 * i is the string of 0 and 1 of chemist i, need[i] is how many beakers chemist i needs.
   Returns the fewest rupees. */
long long cheapest_beakers(int m, const long long* stock, const long long* price, int k, const char* keys,
                           const int* need) {
    int order[16];
    for (int j = 0; j < m; j++) {
        int at = j;
        while (at > 0 && price[order[at - 1]] < price[j]) {
            order[at] = order[at - 1];
            at--;
        }
        order[at] = j;
    }
    long long* short_by = (long long*)calloc(1 << m, sizeof(long long));
    long long* have = (long long*)calloc(1 << m, sizeof(long long));
    for (int c = 0; c < k; c++) {
        int mask = 0;
        for (int i = 0; i < m; i++)
            if (keys[17 * c + order[i]] == '1') mask |= 1 << i;
        short_by[mask] += need[c];
    }
    for (int i = 0; i < m; i++)
        for (int mask = 0; mask < (1 << m); mask++)
            if (mask >> i & 1) short_by[mask] += short_by[mask ^ (1 << i)];
    long long best = 0, cost = 0;
    for (int i = 0; i < m; i++) {
        long long before = best;
        for (int mask = 1 << i; mask < (2 << i); mask++) {
            have[mask] = have[mask ^ (1 << i)] + stock[order[i]];
            if (short_by[mask] - have[mask] > best) best = short_by[mask] - have[mask];
        }
        cost += (best - before) * price[order[i]];
    }
    free(short_by);
    free(have);
    return cost;
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    long long stock[16], price[16];
    for (int j = 0; j < m; j++) scanf("%lld", &stock[j]);
    for (int j = 0; j < m; j++) scanf("%lld", &price[j]);
    char* keys = (char*)malloc(17 * (size_t)k);
    int* need = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%16s %d", keys + 17 * i, &need[i]);
    printf("%lld\n", cheapest_beakers(m, stock, price, k, keys, need));
    free(keys);
    free(need);
    return 0;
}
