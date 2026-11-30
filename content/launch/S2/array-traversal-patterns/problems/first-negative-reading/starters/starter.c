#include <stdio.h>

static int a[100000];

/* Return the 1-based position of the first reading below 0, or 0 if there is none. */
int first_negative(const int *a, int n) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", first_negative(a, n));
    }
    return 0;
}
