#include <stdio.h>

#define MAX_N 85

/* tree_size[m] = how many calls walk(m) makes, itself included.
   tree_size[85] is about 8.4 * 10^17: it needs long long (it passes 2^31 from m = 44). */
long long tree_size[MAX_N + 1];

int kth_call(int n, long long k) {
    /* Call number 1 of walk(n) is walk(n) itself. */
    if (k == 1) return n;
    /* Skip the root. Now k - 1 counts calls inside the two children. */
    long long left = tree_size[n - 1];
    if (k - 1 <= left) return kth_call(n - 1, k - 1);
    /* The whole left subtree comes first; count past it into walk(n - 2). */
    return kth_call(n - 2, k - 1 - left);
}

int main(void) {
    tree_size[0] = 1;
    tree_size[1] = 1;
    for (int m = 2; m <= MAX_N; m++) tree_size[m] = 1 + tree_size[m - 1] + tree_size[m - 2];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long k;
        scanf("%d %lld", &n, &k);
        printf("%d\n", kth_call(n, k));
    }
    return 0;
}
