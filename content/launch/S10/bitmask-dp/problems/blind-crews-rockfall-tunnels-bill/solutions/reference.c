#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Crew j charges fee[j]; bit t - 1 of mask[j] is set when tunnel t is on its list. */
double cheapest_clearing(int n, int m, const int* fee, const int* mask) {
    int full = (1 << n) - 1, covered = 0;
    for (int j = 0; j < m; j++) covered |= mask[j];
    if (covered != full) return -1;
    double* expect = (double*)calloc(full + 1, sizeof(double));
    for (int done = full - 1; done >= 0; done--) {
        double best = 1e18;
        for (int j = 0; j < m; j++) {
            int rest = mask[j] & ~done;
            if (!rest) continue;
            double total = (double)fee[j] * __builtin_popcount(mask[j]);
            int fresh = __builtin_popcount(rest);
            for (; rest; rest &= rest - 1) total += expect[done | (rest & -rest)];
            double value = total / fresh;
            if (value < best) best = value;
        }
        expect[done] = best;
    }
    double answer = expect[0];
    free(expect);
    return answer;
}

int main(void) {
    int n, m, fee[30], mask[30];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < m; j++) {
        int s, t;
        scanf("%d %d", &fee[j], &s);
        mask[j] = 0;
        for (int i = 0; i < s; i++) {
            scanf("%d", &t);
            mask[j] |= 1 << (t - 1);
        }
    }
    double answer = cheapest_clearing(n, m, fee, mask);
    if (answer < 0) printf("-1\n");
    else printf("%.9f\n", answer);
    return 0;
}
