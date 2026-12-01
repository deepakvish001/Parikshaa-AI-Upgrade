#include <stdio.h>
#include <limits.h>

#define MAXN 100000

static int a[MAXN], low_before[MAXN], st[MAXN];

/* The first day k (counted from 1) with days i < j < k and a[i] < a[k] < a[j]; -1 if none.
   st holds possible peaks j (prices strictly fall from bottom to top);
   low_before[j] is the lowest price before day j. */
int first_settle_day(const int *a, int n) {
    int top = -1;
    int lowest = INT_MAX;
    for (int k = 0; k < n; k++) {
        while (top >= 0 && a[st[top]] <= a[k]) top--; /* day k is a better peak from now on */
        if (top >= 0 && low_before[st[top]] < a[k]) return k + 1;
        low_before[k] = lowest;
        st[++top] = k;
        if (a[k] < lowest) lowest = a[k];
    }
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", first_settle_day(a, n));
    }
    return 0;
}
