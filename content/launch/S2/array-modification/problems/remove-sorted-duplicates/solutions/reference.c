#include <stdio.h>

static int a[100000];

/* a is in non-decreasing order. Keep one copy of each value at the front, in order.
   Return how many values were kept. */
int remove_duplicates(int *a, int n) {
    int write = 1;
    for (int read = 1; read < n; read++) {
        if (a[read] != a[write - 1]) {
            a[write] = a[read];
            write++;
        }
    }
    return write;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int m = remove_duplicates(a, n);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
