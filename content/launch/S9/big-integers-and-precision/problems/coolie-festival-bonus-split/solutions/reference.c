#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long rest;
    int at;
} Part;

static int by_rest(const void* x, const void* y) {
    const Part* a = (const Part*)x;
    const Part* b = (const Part*)y;
    if (a->rest != b->rest) return a->rest < b->rest ? 1 : -1;
    return a->at - b->at;
}

/* Write the rupees of each coolie into pay. */
void share_bonus(int n, long long money, const long long* bags, long long* pay) {
    long long total = 0, left = money;
    for (int i = 0; i < n; i++) total += bags[i];
    Part* parts = (Part*)malloc(n * sizeof(Part));
    for (int i = 0; i < n; i++) {
        __int128 product = (__int128)money * bags[i];
        pay[i] = (long long)(product / total);
        parts[i].rest = (long long)(product % total);
        parts[i].at = i;
        left -= pay[i];
    }
    qsort(parts, n, sizeof(Part), by_rest);
    for (long long k = 0; k < left; k++) pay[parts[k].at]++;
    free(parts);
}

int main(void) {
    int n;
    long long money;
    if (scanf("%d %lld", &n, &money) != 2) return 0;
    long long* bags = (long long*)malloc(n * sizeof(long long));
    long long* pay = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &bags[i]);
    share_bonus(n, money, bags, pay);
    for (int i = 0; i < n; i++) printf("%lld%c", pay[i], i + 1 < n ? ' ' : '\n');
    free(bags);
    free(pay);
    return 0;
}
