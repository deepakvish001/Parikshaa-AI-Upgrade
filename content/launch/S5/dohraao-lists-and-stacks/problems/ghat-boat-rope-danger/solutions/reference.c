#include <stdio.h>
#include <stdlib.h>

/* For every day d, the first later day j with a[j] > a[d] + c; ans[d] = j - d, or -1.
   st is a stack of days; going from the right it holds the chain of next strictly higher days,
   so the levels strictly fall from st[0] to the top, and a binary search finds the answer. */
void days_to_danger(const int *a, int n, int c, int *ans) {
    int *st = malloc(sizeof(int) * (n + 1));
    int top = 0;
    for (int d = n - 1; d >= 0; d--) {
        long long limit = (long long)a[d] + c;
        int lo = 0, hi = top - 1, best = -1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (a[st[mid]] > limit) {
                best = mid; /* a candidate; look nearer the top for a closer one */
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        ans[d] = best >= 0 ? st[best] - d : -1;
        while (top > 0 && a[st[top - 1]] <= a[d]) top--; /* day d hides lower-or-equal days */
        st[top++] = d;
    }
    free(st);
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int *a = malloc(sizeof(int) * n);
    int *ans = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    days_to_danger(a, n, c, ans);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", ans[i]);
    printf("\n");
    return 0;
}
