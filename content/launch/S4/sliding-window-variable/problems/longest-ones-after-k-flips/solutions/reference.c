#include <stdio.h>

static char s[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200000s", &n, &k, s) != 3) return 0;
    /* The window is days l..r (0-based); zeros counts the absent days inside it. */
    int best = 0, zeros = 0, l = 0;
    for (int r = 0; r < n; r++) {
        if (s[r] == '0') zeros++;
        while (zeros > k) { /* too many absent days: the leftmost day leaves */
            if (s[l] == '0') zeros--;
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    printf("%d\n", best);
    return 0;
}
