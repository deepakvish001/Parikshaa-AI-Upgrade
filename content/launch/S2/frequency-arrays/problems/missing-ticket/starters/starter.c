#include <stdio.h>

static int tickets[100000];

/* tickets holds n - 1 different numbers from 1 to n. Return the one that is missing. */
long long find_missing(int n, const int *tickets) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n - 1; i++) scanf("%d", &tickets[i]);
    printf("%lld\n", find_missing(n, tickets));
    return 0;
}
