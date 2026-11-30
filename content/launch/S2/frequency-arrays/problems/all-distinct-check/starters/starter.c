#include <stdio.h>

#define MAXV 1000

static int a[2000];
static int cnt[MAXV + 1];

/* Return 1 if all n values are different, else 0.
   Leave every box of cnt at 0 again before you return. */
int all_distinct(const int *a, int n) {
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
        puts(all_distinct(a, n) ? "YES" : "NO");
    }
    return 0;
}
