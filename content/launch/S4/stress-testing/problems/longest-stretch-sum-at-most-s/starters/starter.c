#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int ans = 0;
    /* TODO: the length of the longest stretch whose total is at most S */
    printf("%d\n", ans);
    free(a);
    return 0;
}
