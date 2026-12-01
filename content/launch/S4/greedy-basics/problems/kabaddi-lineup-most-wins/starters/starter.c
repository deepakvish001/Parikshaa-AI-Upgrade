#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *r = malloc(sizeof(int) * (size_t)n), *d = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);   /* our raiders */
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);   /* their defenders */
    int wins = 0;
    /* TODO: the most matches our raiders can win */
    printf("%d\n", wins);
    free(r);
    free(d);
    return 0;
}
