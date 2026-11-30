#include <stdio.h>

/* Leap of faith: out[] gets the k-th list (in dictionary order) among the non-empty
   increasing lists made of the numbers lo..n; *len is its length so far.
   The lists that start with j number 2^(n - j), up to 2^59: use 1LL << (n - j). */
void kth_list(int lo, int n, long long k, int *out, int *len) {
    int j = lo;
    long long block = 1LL << (n - j);
    while (k > block) {
        k -= block;
        j++;
        block = 1LL << (n - j);
    }
    out[(*len)++] = j;
    /* Inside the block of j, the first list is [j] alone. */
    if (k == 1) return;
    kth_list(j + 1, n, k - 1, out, len);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long k;
        if (scanf("%d %lld", &n, &k) != 2) return 0;
        int out[60], len = 0;
        kth_list(1, n, k, out, &len);
        for (int p = 0; p < len; p++) printf(p ? " %d" : "%d", out[p]);
        printf("\n");
    }
    return 0;
}
