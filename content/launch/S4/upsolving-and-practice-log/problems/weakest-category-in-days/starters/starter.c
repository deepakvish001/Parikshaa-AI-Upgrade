#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *names[6] = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)(n + 1));   /* a[1..n], each 1..6 */
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    /* TODO: prepare what you need from a here */
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        int best = 0, cnt = 0;   /* TODO: the most frequent category among the entries l..r */
        printf("%s %d\n", names[best], cnt);
    }
    free(a);
    return 0;
}
