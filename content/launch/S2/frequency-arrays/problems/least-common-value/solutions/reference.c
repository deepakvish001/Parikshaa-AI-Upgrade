#include <stdio.h>

#define MAXV 1000

static int a[100000];

int least_common(const int *a, int n) {
    int cnt[MAXV + 1];
    for (int v = 0; v <= MAXV; v++) cnt[v] = 0;
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    /* Start best_count above any real count. Skip boxes with 0: those stamps nobody has.
       Walking up with strict < keeps the smaller number on a tie. */
    int best = 0;
    int best_count = n + 1;
    for (int v = 1; v <= MAXV; v++) {
        if (cnt[v] > 0 && cnt[v] < best_count) {
            best = v;
            best_count = cnt[v];
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", least_common(a, n));
    return 0;
}
