#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long v, d; int t; } Dish;
static int by_ratio(const void* a, const void* b) {
    const Dish* x = (const Dish*)a;
    const Dish* y = (const Dish*)b;
    long long left = x->t * y->d, right = y->t * x->d;
    return left < right ? -1 : left > right ? 1 : 0;
}

/* Order i is worth v[i], loses d[i] each minute and needs t[i] stove minutes; T minutes of stove. */
long long most_money(int n, const long long* v, const long long* d, const int* t, int T) {
    Dish* dishes = (Dish*)malloc(n * sizeof(Dish));
    for (int i = 0; i < n; i++) dishes[i] = (Dish){v[i], d[i], t[i]};
    qsort(dishes, n, sizeof(Dish), by_ratio);
    long long low = -1000000000000000000LL;
    long long* plain = (long long*)malloc((T + 1) * sizeof(long long));
    long long* boxed = (long long*)malloc((T + 1) * sizeof(long long));
    for (int j = 0; j <= T; j++) plain[j] = boxed[j] = low;
    plain[0] = 0;
    long long top = 0;
    for (int i = 0; i < n; i++) {
        int need = dishes[i].t;
        for (int j = T; j >= 0; j--) {
            if (plain[j] + dishes[i].v > boxed[j]) boxed[j] = plain[j] + dishes[i].v;
            if (j >= need) {
                long long gain = dishes[i].v - dishes[i].d * j;
                if (boxed[j - need] + gain > boxed[j]) boxed[j] = boxed[j - need] + gain;
                if (plain[j - need] + gain > plain[j]) plain[j] = plain[j - need] + gain;
            }
        }
        for (int j = 0; j <= T; j++) {
            if (plain[j] > top) top = plain[j];
            if (boxed[j] > top) top = boxed[j];
        }
    }
    free(dishes);
    free(plain);
    free(boxed);
    return top;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    long long* v = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld %d", &v[i], &d[i], &t[i]);
    printf("%lld\n", most_money(n, v, d, t, T));
    free(v);
    free(d);
    free(t);
    return 0;
}
