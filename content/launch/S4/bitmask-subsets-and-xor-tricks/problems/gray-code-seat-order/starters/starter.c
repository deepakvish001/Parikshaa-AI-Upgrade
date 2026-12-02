#include <stdio.h>
#include <string.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char kind[8];
    while (q--) {
        unsigned long long val, ans = 0;
        scanf("%7s %llu", kind, &val);
        /* TODO: kind "pos" -> the code at seat val; kind "find" -> the seat of code val */
        printf("%llu\n", ans);
    }
    return 0;
}
