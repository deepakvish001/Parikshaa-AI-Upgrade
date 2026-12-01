#include <stdio.h>

#define MAXN 100000

static int h[MAXN], ans[MAXN], st[MAXN];

/* ans[i] = how many students to the right student i can see. i sees j if everybody between
   them is strictly shorter than both h[i] and h[j]. */
void count_visible(const int *h, int n, int *ans) {
    int top = -1; /* st[top] is the top; from top to bottom the heights strictly go up */
    for (int i = n - 1; i >= 0; i--) {
        int seen = 0;
        while (top >= 0 && h[st[top]] < h[i]) { /* shorter: seen by i, hidden from the left */
            top--;
            seen++;
        }
        if (top >= 0) {
            seen++; /* the first one at least as tall as i */
            if (h[st[top]] == h[i]) top--; /* same height: hidden behind i from now on */
        }
        ans[i] = seen;
        st[++top] = i;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &h[i]);
        count_visible(h, n, ans);
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", ans[i]);
        printf("\n");
    }
    return 0;
}
