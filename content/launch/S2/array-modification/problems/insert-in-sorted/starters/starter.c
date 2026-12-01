#include <stdio.h>

static int a[100001];

/* a holds size values in non-decreasing order, plus one free box at the end (a[size]).
   Put x in its place, after any values equal to x, by shifting the bigger values right.
   Return the box index (0-based) where x was put. */
int insert_in_sorted(int *a, int size, int x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int p = insert_in_sorted(a, n, x);
    printf("%d\n", p + 1);
    for (int i = 0; i <= n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
