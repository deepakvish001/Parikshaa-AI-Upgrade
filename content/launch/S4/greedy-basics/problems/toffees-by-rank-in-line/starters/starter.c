#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *marks = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    long long total = 0;
    /* TODO: the fewest toffees in total */
    printf("%lld\n", total);
    free(marks);
    return 0;
}
