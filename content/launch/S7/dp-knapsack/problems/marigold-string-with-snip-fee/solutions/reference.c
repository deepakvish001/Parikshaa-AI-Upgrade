#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[k - 1] is the price of a piece of k feet */
long long best_profit(int L, int m, int c, const int* price) {
    long long* best = (long long*)calloc(L + 1, sizeof(long long));
    for (int size = 1; size <= L; size++) {
        long long top = size <= m ? price[size - 1] : -1000000000000000000LL;
        for (int k = 1; k <= m && k < size; k++) {
            long long value = price[k - 1] - c + best[size - k];
            if (value > top) top = value;
        }
        best[size] = top;
    }
    long long answer = best[L];
    free(best);
    return answer;
}

int main(void) {
    int L, m, c;
    static int price[3005];
    if (scanf("%d %d %d", &L, &m, &c) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &price[i]);
    printf("%lld\n", best_profit(L, m, c, price));
    return 0;
}
