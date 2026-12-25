#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int possible(int odd, int even, int parity, int want) {
    int from_odd = (odd + parity) / 2;
    int low = from_odd + (parity == 1 || odd > 0 ? 0 : even);
    int high = from_odd + (parity == 0 || odd > 0 ? even : 0);
    return low <= want && want <= high;
}

/* Fill order with the n weights; return 0 when impossible. */
int stone_order(int n, int q, int* order) {
    int odd = (n + 1) / 2, even = n / 2;
    if (!possible(odd, even, 0, q)) return 0;
    int next_odd = 1, next_even = 2, parity = 0;
    for (int step = 0; step < n; step++) {
        int flip = odd > 0 && !(even > 0 && next_even < next_odd) ? 1 : 0;
        int after = parity ^ flip;
        if (!possible(odd - flip, even - 1 + flip, after, q - (after == 0))) {
            flip ^= 1;
            after = parity ^ flip;
        }
        if (flip) {
            order[step] = next_odd;
            next_odd += 2;
            odd--;
        } else {
            order[step] = next_even;
            next_even += 2;
            even--;
        }
        parity = after;
        q -= parity == 0;
    }
    return 1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* order = (int*)malloc(n * sizeof(int));
    if (!stone_order(n, q, order)) printf("-1");
    else
        for (int i = 0; i < n; i++) printf("%d ", order[i]);
    printf("\n");
    free(order);
    return 0;
}
