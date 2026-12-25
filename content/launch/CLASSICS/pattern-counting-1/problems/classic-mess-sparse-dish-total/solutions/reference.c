#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int dish;
    int value;
} Entry;

static int by_dish(const void* x, const void* y) {
    int a = ((const Entry*)x)->dish, b = ((const Entry*)y)->dish;
    return (a > b) - (a < b);
}

/* Return the sum of a * b over all dishes. Dishes not listed are 0. */
long long sparse_dot(int p, const int* a_dish, const int* a_value, int q, const int* b_dish, const int* b_value) {
    Entry* other = (Entry*)malloc((q + 1) * sizeof(Entry));
    for (int i = 0; i < q; i++) {
        other[i].dish = b_dish[i];
        other[i].value = b_value[i];
    }
    qsort(other, q, sizeof(Entry), by_dish);
    long long total = 0;
    for (int i = 0; i < p; i++) {
        Entry key = {a_dish[i], 0};
        Entry* found = (Entry*)bsearch(&key, other, q, sizeof(Entry), by_dish);
        if (found != NULL) total += (long long)a_value[i] * found->value;
    }
    free(other);
    return total;
}

int main(void) {
    int n, p, q;
    if (scanf("%d %d %d", &n, &p, &q) != 3) return 0;
    int* a_dish = (int*)malloc((p + 1) * sizeof(int));
    int* a_value = (int*)malloc((p + 1) * sizeof(int));
    int* b_dish = (int*)malloc((q + 1) * sizeof(int));
    int* b_value = (int*)malloc((q + 1) * sizeof(int));
    for (int i = 0; i < p; i++) scanf("%d %d", &a_dish[i], &a_value[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &b_dish[i], &b_value[i]);
    printf("%lld\n", sparse_dot(p, a_dish, a_value, q, b_dish, b_value));
    free(a_dish);
    free(a_value);
    free(b_dish);
    free(b_value);
    return 0;
}
