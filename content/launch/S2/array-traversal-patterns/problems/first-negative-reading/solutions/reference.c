#include <stdio.h>

static int a[100000];

/* Stop at the first reading below 0. Zero is not negative. */
int first_negative(const int *a, int n) {
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) return i + 1;
    }
    return 0;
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
