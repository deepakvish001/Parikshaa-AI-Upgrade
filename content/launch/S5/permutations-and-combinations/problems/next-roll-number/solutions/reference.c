#include <stdio.h>

static int a[70000];
/* The whole output: at most 70000 numbers of 11 characters and 10000 words of 8. */
static char out[70000 * 11 + 10000 * 9 + 64];
static int len = 0;

int next_order(int *v, int n) {
    /* 1. Pivot: walk from the right while the values do not go up. */
    int i = n - 2;
    while (i >= 0 && v[i] >= v[i + 1]) i--;
    if (i >= 0) {
        /* 2. Swap the pivot with the rightmost value that is bigger than it. */
        int j = n - 1;
        while (v[j] <= v[i]) j--;
        int tmp = v[i]; v[i] = v[j]; v[j] = tmp;
    }
    /* 3. Reverse the tail after i (the whole array when there is no pivot). */
    int lo = i + 1, hi = n - 1;
    while (lo < hi) {
        int tmp = v[lo]; v[lo] = v[hi]; v[hi] = tmp;
        lo++;
        hi--;
    }
    return i >= 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        int found = next_order(a, n);
        len += sprintf(out + len, "%s", found ? "next" : "wrapped");
        for (int i = 0; i < n; i++) len += sprintf(out + len, " %d", a[i]);
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
