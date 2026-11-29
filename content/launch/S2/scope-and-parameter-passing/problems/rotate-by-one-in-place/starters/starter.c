#include <stdio.h>

static int a[50000];

/* Move every value one box to the left, and the first value to the last box.
   Change the array a itself: main prints it after the call. */
void rotate_left_once(int *a, int n) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    rotate_left_once(a, n);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
