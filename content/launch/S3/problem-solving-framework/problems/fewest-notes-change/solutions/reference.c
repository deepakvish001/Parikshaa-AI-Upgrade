#include <stdio.h>

/* Greedy from the largest note down, everything in long long. */
int main(void) {
    const long long notes[10] = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        long long rest, counts[10], total = 0;
        if (scanf("%lld", &rest) != 1) return 0;
        for (int k = 0; k < 10; k++) {
            counts[k] = rest / notes[k];
            rest -= counts[k] * notes[k];
            total += counts[k];
        }
        printf("%lld", total);
        for (int k = 0; k < 10; k++) printf(" %lld", counts[k]);
        printf("\n");
    }
    return 0;
}
