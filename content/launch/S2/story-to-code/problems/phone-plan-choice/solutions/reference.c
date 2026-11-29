#include <stdio.h>

struct choice {
    long long cost;
    const char *name;
};

/* Count only the days with data: the daily plan charges d for each of them.
   d * days can reach 3 * 10^10, so every price is a long long. */
struct choice choose_plan(long long d, long long m, const int *used, int len) {
    long long days = 0;
    for (int i = 0; i < len; i++) {
        if (used[i] == 1) days++;
    }
    long long daily = d * days;
    struct choice c;
    if (daily < m) {
        c.cost = daily;
        c.name = "DAILY";
    } else if (m < daily) {
        c.cost = m;
        c.name = "MONTHLY";
    } else {
        c.cost = m;
        c.name = "SAME";
    }
    return c;
}

int main(void) {
    long long d, m;
    int used[30];
    if (scanf("%lld %lld", &d, &m) != 2) return 0;
    for (int i = 0; i < 30; i++) scanf("%d", &used[i]);
    struct choice c = choose_plan(d, m, used, 30);
    printf("%lld %s\n", c.cost, c.name);
    return 0;
}
