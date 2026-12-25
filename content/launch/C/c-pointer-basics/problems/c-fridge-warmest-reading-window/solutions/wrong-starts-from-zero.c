#include <stdio.h>

const int *warmest(const int *first, const int *last) {
    const int *best = first;
    int top = 0;
    for (const int *p = first; p <= last; p++) {
        if (*p > top) {
            top = *p;
            best = p;
        }
    }
    return best;
}

void add_to(long long *const total, const int *value) {
    *total += *value;
}

int main(void) {
    static int store[1000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &store[i]);
    const int *log = store;
    long long total = 0;
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        const int *best = warmest(log + l - 1, log + r - 1);
        add_to(&total, best);
        int hour = 0;
        for (int i = 0; i < n; i++) {
            if (best == log + i) hour = i + 1;
        }
        printf("%d %d %lld\n", hour, hour ? *best : 0, total);
    }
    return 0;
}
