#include <stdio.h>

/* Each break adds 1 piece: a box needs (squares - pieces) breaks, whatever the order. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int box = 0; box < q; box++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        long long need = 0;
        for (int j = 0; j < k; j++) {
            long long r, c;
            if (scanf("%lld %lld", &r, &c) != 2) return 0;
            need += r * c - 1;
        }
        printf("%lld %lld\n", need, need);
    }
    return 0;
}
