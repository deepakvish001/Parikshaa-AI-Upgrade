#include <stdio.h>

struct choice {
    long long cost;
    const char *name;
};

/* Return the cheaper plan's cost and its name: "DAILY", "MONTHLY" or "SAME". */
struct choice choose_plan(long long d, long long m, const int *used, int len) {
    struct choice c;
    c.cost = 0;
    c.name = "SAME";
    /* TODO: your code here */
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
