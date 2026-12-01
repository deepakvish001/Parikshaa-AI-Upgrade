#include <stdio.h>

static int a[100000];
static int cnt[100001];

struct repeated_missing {
    int repeated;
    int missing;
};

/* Values are 1..n, so we need n + 1 boxes: box n must exist. Box 0 stays unused.
   cnt is a global, so it starts full of zeros. */
struct repeated_missing repeated_and_missing(const int *a, int n) {
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    struct repeated_missing r;
    r.repeated = 0;
    r.missing = 0;
    for (int v = 1; v <= n; v++) {
        if (cnt[v] == 2) r.repeated = v;
        else if (cnt[v] == 0) r.missing = v;
    }
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    struct repeated_missing r = repeated_and_missing(a, n);
    printf("%d %d\n", r.repeated, r.missing);
    return 0;
}
