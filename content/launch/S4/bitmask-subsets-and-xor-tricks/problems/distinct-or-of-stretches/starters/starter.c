#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long answer = 0;   /* TODO: the number of different ORs over all stretches a[l..r] */
    printf("%lld\n", answer);
    free(a);
    return 0;
}
