#include <stdio.h>

int countPass(const int *a, int n, int limit, int (*rule)(int value, int limit)) {
    int count = 0;
    int last = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || a[i] != a[i - 1]) last = rule(a[i], limit) != 0;
        count += last;
    }
    return count;
}

static long long record;

static void note(int v) {
    record = (record * 31 + v + 1) % 1000003;
}

static int atLeast(int v, int limit) {
    note(v);
    return v >= limit;
}

static int below(int v, int limit) {
    note(v);
    return v < limit ? limit - v : 0;
}

static int multiple(int v, int limit) {
    note(v);
    return v % limit == 0 ? 7 : 0;
}

static int different(int v, int limit) {
    note(v);
    return v - limit;
}

int main(void) {
    static int a[1005];
    int (*rules[4])(int, int) = {atLeast, below, multiple, different};
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    while (q--) {
        int kind, limit;
        scanf("%d %d", &kind, &limit);
        record = 0;
        int c = countPass(a, n, limit, rules[kind - 1]);
        printf("%d %lld\n", c, record);
    }
    return 0;
}
