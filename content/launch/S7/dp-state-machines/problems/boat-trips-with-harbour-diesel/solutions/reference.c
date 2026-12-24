#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_earning(int n, int diesel, const int* catches) {
    long long harbour = 0, sea = -1000000000000LL;
    for (int i = 0; i < n; i++) {
        long long newHarbour = harbour > sea ? harbour : sea;
        long long start = harbour - diesel;
        long long newSea = (sea > start ? sea : start) + catches[i];
        harbour = newHarbour;
        sea = newSea;
    }
    return harbour > sea ? harbour : sea;
}

int main(void) {
    static int catches[100000];
    int n, diesel;
    if (scanf("%d %d", &n, &diesel) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &catches[i]);
    printf("%lld\n", best_earning(n, diesel, catches));
    return 0;
}
