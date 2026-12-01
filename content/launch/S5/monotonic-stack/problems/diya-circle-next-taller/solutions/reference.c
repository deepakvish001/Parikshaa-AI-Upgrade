#include <stdio.h>

#define MAXN 100000

static int h[MAXN], ans[MAXN], st[MAXN];

/* For every diya i, the number of steps clockwise to the first strictly taller diya, or -1. */
void steps_to_taller(const int *h, int n, int *ans) {
    int top = -1; /* st[top] is the top of the stack of waiting indices */
    for (int i = 0; i < n; i++) ans[i] = -1;
    /* Walk the circle twice: k = 0 .. 2n-1 visits diya k % n. The second lap only answers. */
    for (int k = 0; k < 2 * n; k++) {
        int i = k % n;
        while (top >= 0 && h[st[top]] < h[i]) { /* strictly taller only */
            int j = st[top--];
            ans[j] = k - j;
        }
        if (k < n) st[++top] = i;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &h[i]);
        steps_to_taller(h, n, ans);
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", ans[i]);
        printf("\n");
    }
    return 0;
}
