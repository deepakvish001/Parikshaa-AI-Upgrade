#include <stdio.h>

static int a[100000];

/* Return how many scores after the first one are strictly bigger than the first score. */
int count_beats_first(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_beats_first(a, n));
    return 0;
}
