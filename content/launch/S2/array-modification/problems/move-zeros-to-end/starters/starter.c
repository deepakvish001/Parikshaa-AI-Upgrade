#include <stdio.h>

static int a[100000];

/* Move every 0 in a to the end, keeping the other values in their old order.
   Change the array a itself: main prints it after the call. */
void move_zeros_to_end(int *a, int n) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    move_zeros_to_end(a, n);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
