#include <stdio.h>

static int a[100001];

/* a holds size values in non-decreasing order, plus one free box at the end.
   Shift every value bigger than x one box right, from the end, then put x in the hole. */
int insert_in_sorted(int *a, int size, int x) {
    int i = size - 1;
    while (i >= 0 && a[i] > x) {
        a[i + 1] = a[i];
        i--;
    }
    a[i + 1] = x;
    return i + 1;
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
