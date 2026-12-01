#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *d = malloc(sizeof(int) * (size_t)(n + 1));   /* d[0..n-1] */
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int count = 0;
    /* TODO: find every different triplet x <= y <= z with x + y + z = 0, count them,
       and print the count and then the triplets in sorted order */
    printf("%d\n", count);
    free(d);
    return 0;
}
