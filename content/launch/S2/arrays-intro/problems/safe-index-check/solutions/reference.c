#include <stdio.h>

static int a[50000];

/* A real box has an index from 0 to n - 1. Check both ends. */
int is_valid_index(int n, int k) {
    return k >= 0 && k < n;
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &q);
    while (q--) {
        int k;
        scanf("%d", &k);
        if (is_valid_index(n, k)) printf("%d\n", a[k]);
        else printf("INVALID\n");
    }
    return 0;
}
