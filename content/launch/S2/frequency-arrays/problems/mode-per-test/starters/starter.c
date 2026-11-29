#include <stdio.h>

#define MAXV 100000

static int a[100000];
static int cnt[MAXV + 1]; /* a global: made once, starts full of zeros */

/* Return the code that appears most often in a (the smaller code on a tie).
   Use cnt, and before you return, set back to 0 only the boxes this day used. */
int mode_of(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", mode_of(a, n));
    }
    return 0;
}
