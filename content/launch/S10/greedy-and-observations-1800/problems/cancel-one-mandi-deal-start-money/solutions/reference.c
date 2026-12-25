#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int group;
    long long key, need, gain;
} Deal;

static int by_order(const void* x, const void* y) {
    const Deal* a = (const Deal*)x;
    const Deal* b = (const Deal*)y;
    if (a->group != b->group) return a->group - b->group;
    return (a->key > b->key) - (a->key < b->key);
}

/* Deals are indexed from 0. Returns the smallest starting money, at most one deal cancelled. */
long long least_start(int n, const long long* need, const long long* gain) {
    Deal* order = (Deal*)malloc(n * sizeof(Deal));
    for (int i = 0; i < n; i++) {
        order[i].group = gain[i] < 0;
        order[i].key = gain[i] < 0 ? -need[i] - gain[i] : need[i];
        order[i].need = need[i];
        order[i].gain = gain[i];
    }
    qsort(order, n, sizeof(Deal), by_order);
    long long* wants = (long long*)malloc(n * sizeof(long long));
    long long* later = (long long*)malloc((n + 1) * sizeof(long long));
    long long money = 0;
    for (int j = 0; j < n; j++) {
        wants[j] = order[j].need - money;
        money += order[j].gain;
    }
    later[n] = -(1LL << 60);
    for (int j = n - 1; j >= 0; j--) later[j] = later[j + 1] > wants[j] ? later[j + 1] : wants[j];
    long long best = later[0] > 0 ? later[0] : 0, before = 0;
    for (int j = 0; j < n; j++) {
        long long rest = later[j + 1] + order[j].gain;
        long long cost = rest > before ? rest : before;
        if (cost < best) best = cost;
        if (wants[j] > before) before = wants[j];
    }
    free(order);
    free(wants);
    free(later);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* need = (long long*)malloc(n * sizeof(long long));
    long long* gain = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &need[i], &gain[i]);
    printf("%lld\n", least_start(n, need, gain));
    free(need);
    free(gain);
    return 0;
}
