#include <stdio.h>

static int a[100000];
static int cnt[1000001];

struct counts {
    int distinct;
    int once;
};

/* The count array needs one box per value from 0 to the largest value: top + 1 boxes.
   It is a global, so it starts full of zeros. */
struct counts unique_counts(const int *a, int n) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > top) top = a[i];
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    struct counts r;
    r.distinct = 0;
    r.once = 0;
    for (int v = 0; v <= top; v++) {
        if (cnt[v] > 0) r.distinct++;
        if (cnt[v] == 1) r.once++;
    }
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    struct counts r = unique_counts(a, n);
    printf("%d %d\n", r.distinct, r.once);
    return 0;
}
