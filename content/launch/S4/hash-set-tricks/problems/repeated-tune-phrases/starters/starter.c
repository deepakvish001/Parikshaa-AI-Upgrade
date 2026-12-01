#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    long long answer = 0;
    /* TODO: count the different phrases of L notes that start at 2 or more places in s */
    printf("%lld\n", answer);
    free(s);
    return 0;
}
