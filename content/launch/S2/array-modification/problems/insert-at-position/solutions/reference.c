#include <stdio.h>

static int a[100001];

/* a has one free box at the end. Open a hole at box p - 1 by shifting from the END,
   so no value is overwritten before it has moved, then put x in the hole. */
void insert_at(int *a, int size, int p, int x) {
    int pos = p - 1;
    for (int i = size; i > pos; i--) {
        a[i] = a[i - 1];
    }
    a[pos] = x;
}

int main(void) {
    int n, p, x;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d %d", &p, &x);
    insert_at(a, n, p, x);
    for (int i = 0; i <= n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
