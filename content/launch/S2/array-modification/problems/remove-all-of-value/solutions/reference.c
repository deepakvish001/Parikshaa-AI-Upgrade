#include <stdio.h>

static int a[100000];

/* Copy every value that is not x to the front of a, in order. Return how many were kept. */
int remove_all(int *a, int n, int x) {
    int write = 0;
    for (int read = 0; read < n; read++) {
        if (a[read] != x) {
            a[write] = a[read];
            write++;
        }
    }
    return write;
}

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int m = remove_all(a, n, x);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
