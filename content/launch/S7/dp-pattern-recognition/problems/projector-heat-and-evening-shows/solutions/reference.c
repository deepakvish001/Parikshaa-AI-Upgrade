#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long max_earning(int n, const int* pay, int k) {
    const long long none = -1000000000000LL;
    long long best[101], after[101];
    for (int heat = 0; heat <= k; heat++) best[heat] = none;
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int heat = 0; heat <= k; heat++) after[heat] = none;
        for (int heat = 0; heat <= k; heat++) {
            int cool = heat > 2 ? heat - 2 : 0;
            if (best[heat] > after[cool]) after[cool] = best[heat];
            if (heat < k && best[heat] + pay[i] > after[heat + 1]) after[heat + 1] = best[heat] + pay[i];
        }
        for (int heat = 0; heat <= k; heat++) best[heat] = after[heat];
    }
    long long answer = 0;
    for (int heat = 0; heat <= k; heat++)
        if (best[heat] > answer) answer = best[heat];
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    static int pay[5000];
    for (int i = 0; i < n; i++) scanf("%d", &pay[i]);
    printf("%lld\n", max_earning(n, pay, k));
    return 0;
}
