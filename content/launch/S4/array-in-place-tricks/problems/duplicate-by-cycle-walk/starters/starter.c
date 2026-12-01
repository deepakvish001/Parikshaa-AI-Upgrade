#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)(n + 1));   /* a[0..n], every value in 1..n */
    for (int i = 0; i <= n; i++) scanf("%d", &a[i]);
    int ans = 0;   /* TODO: the token number that appears more than once */
    printf("%d\n", ans);
    free(a);
    return 0;
}
