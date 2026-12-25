#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* T is tea, C is coffee, S is a samosa. Counts the stretches with teas - coffees >= k. */
long long tea_stretches(const char* sales, int k) {
    int n = (int)strlen(sales);
    int shift = 2 * n + 1;
    int* seen = (int*)calloc(3 * (size_t)n + 3, sizeof(int));
    seen[shift] = 1;
    long long low = k == 0 ? 1 : 0, total = 0;
    int lead = 0;
    for (int i = 0; i < n; i++) {
        if (sales[i] == 'T') {
            lead++;
            low += seen[lead - k + shift];
        } else if (sales[i] == 'C') {
            low -= seen[lead - k + shift];
            lead--;
        }
        total += low;
        seen[lead + shift]++;
        if (k == 0) low++;
    }
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char* sales = (char*)calloc((size_t)n + 1, 1);
    if (scanf("%s", sales) != 1) return 0;
    printf("%lld\n", tea_stretches(sales, k));
    free(sales);
    return 0;
}
