#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the brightness of bulb i. Return the smallest code x, or -1. */
int hill_code(int n, const int* a) {
    static int bit[70000], after_one[70000], after_zero[70000];
    for (int i = 0; i + 1 < n; i++) {
        int differ = a[i] ^ a[i + 1];
        if (differ == 0) return -1;
        while (differ & (differ - 1)) differ &= differ - 1;
        bit[i] = differ;
    }
    after_one[n - 1] = 0;
    after_zero[n - 1] = 0;
    for (int i = n - 2; i >= 0; i--) {
        int set = (a[i] & bit[i]) != 0;
        after_one[i] = after_one[i + 1] | (set ? 0 : bit[i]);
        after_zero[i] = after_zero[i + 1] | (set ? bit[i] : 0);
    }
    int best = -1, one = 0, zero = 0;
    for (int peak = 0; peak < n; peak++) {
        int ones = one | after_one[peak];
        if ((ones & (zero | after_zero[peak])) == 0 && (best < 0 || ones < best)) best = ones;
        if (peak < n - 1) {
            if (a[peak] & bit[peak]) one |= bit[peak];
            else zero |= bit[peak];
        }
    }
    return best;
}

int main(void) {
    static int a[70000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", hill_code(n, a));
    return 0;
}
