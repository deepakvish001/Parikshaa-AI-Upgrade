#include <stdio.h>

static int a[100000];
static int cnt[100001]; /* a global array starts full of zeros */
static int found[100001];

/* Write every value that appears exactly k times into out, smallest first. Return how many. */
int values_seen_k(const int *a, int n, int k, int *out) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > top) top = a[i];
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    int m = 0;
    for (int v = 0; v <= top; v++)
        if (cnt[v] == k) out[m++] = v;
    return m;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int m = values_seen_k(a, n, k, found);
    if (m == 0) {
        printf("NONE\n");
    } else {
        for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", found[i]);
        printf("\n");
    }
    return 0;
}
