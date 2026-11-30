#include <stdio.h>
#include <string.h>

/* C has no rotate: a left rotation by s is 3 reversals, of [0, s), of [s, n) and of [0, n). */
static int shelf[2000];

static void rev(int lo, int hi) { /* reverses shelf[lo..hi-1] */
    for (hi--; lo < hi; lo++, hi--) {
        int t = shelf[lo];
        shelf[lo] = shelf[hi];
        shelf[hi] = t;
    }
}

static void rotl(int n, int s) {
    rev(0, s);
    rev(s, n);
    rev(0, n);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &shelf[i]) != 1) return 0;
    char op[8];
    for (int j = 0; j < q; j++) {
        if (scanf("%7s", op) != 1) return 0;
        if (strcmp(op, "rev") == 0) {
            int l, r;
            if (scanf("%d %d", &l, &r) != 2) return 0;
            rev(l - 1, r);
        } else {
            long long k;
            if (scanf("%lld", &k) != 1) return 0;
            int s = (int)(k % n);
            rotl(n, strcmp(op, "rotl") == 0 ? s : (n - s) % n);
        }
    }
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", shelf[i]);
    printf("\n");
    return 0;
}
