#include <stdio.h>

int main(void) {
    int g;
    if (scanf("%d", &g) != 1) return 0;
    int lite = g > 10 ? 199 + 20 * (g - 10) : 199;
    int plus = g > 25 ? 299 + 15 * (g - 25) : 299;
    int full = 499;
    const char *name = "LITE";
    int cost = lite;
    if (plus < cost) {
        name = "PLUS";
        cost = plus;
    }
    if (full < cost) {
        name = "MAX";
        cost = full;
    }
    printf("%s %d\n", name, cost);
    return 0;
}
