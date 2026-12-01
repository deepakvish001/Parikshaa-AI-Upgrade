#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* pre[i] = how many of the readings 1..i are even. In C, -7 % 2 is -1, so test "== 0". */
    int *pre = calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int x;
        scanf("%d", &x);
        pre[i] = pre[i - 1] + (x % 2 == 0);
    }
    for (int k = 0; k < q; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        printf("%d\n", pre[r] - pre[l - 1]);
    }
    free(pre);
    return 0;
}
