#include <stdio.h>

static int a[100000];

/* Return how many marks in a are at least p (a mark equal to p passes). */
int count_passing(const int *a, int n, int p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, p;
        scanf("%d %d", &n, &p);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", count_passing(a, n, p));
    }
    return 0;
}
