#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long B;
    if (scanf("%d %lld", &n, &B) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    long long ans = 0;
    /* TODO: the highest level x such that every section can reach x with at most B bags */
    printf("%lld\n", ans);
    free(h);
    return 0;
}
