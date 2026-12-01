#include <stdio.h>

static int a[50000];

/* Return 1 if k is the index of a real box (the array has n boxes), else 0. */
int is_valid_index(int n, int k) {
    /* TODO: your code here */
    return 0;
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
