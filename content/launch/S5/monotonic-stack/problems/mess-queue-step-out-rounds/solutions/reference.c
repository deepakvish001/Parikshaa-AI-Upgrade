#include <stdio.h>
#include <stdlib.h>

static int st_h[100000], st_r[100000];

/* Returns the number of rounds in which at least one student steps out.
   The stack keeps students still waiting for a taller-or-equal student behind them;
   heights on it strictly fall from bottom to top. st_r[j] is the round in which st_h[j] steps out (0 = never). */
int rounds_to_settle(const int *h, int n) {
    int top = 0, best = 0;
    for (int i = 0; i < n; i++) {
        int x = h[i], r = 0;
        while (top > 0 && st_h[top - 1] <= x) {
            if (st_r[top - 1] > r) r = st_r[top - 1];
            top--;
        }
        r = (top == 0) ? 0 : r + 1;
        st_h[top] = x;
        st_r[top] = r;
        top++;
        if (r > best) best = r;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static int h[100000];
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &h[i]);
        printf("%d\n", rounds_to_settle(h, n));
    }
    return 0;
}
