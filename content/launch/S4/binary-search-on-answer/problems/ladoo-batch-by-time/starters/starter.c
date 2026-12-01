#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long P;
    if (scanf("%d %lld", &n, &P) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    long long ans = 0;
    /* TODO: the smallest whole minute T by which at least P batches are ready */
    printf("%lld\n", ans);
    free(t);
    return 0;
}
