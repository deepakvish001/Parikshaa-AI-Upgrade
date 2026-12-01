#include <stdio.h>

static int a[100000], b[100000];

/* Fill b: every even value of a in its old order, then every odd value in its old order.
   x % 2 != 0 means odd, also for negative x (in C -3 % 2 is -1, not 1). */
void evens_first(const int *a, int n, int *b) {
    int j = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) {
            b[j] = a[i];
            j++;
        }
    }
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 != 0) {
            b[j] = a[i];
            j++;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    evens_first(a, n, b);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", b[i]);
    printf("\n");
    return 0;
}
