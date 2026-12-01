#include <stdio.h>

static int a[100000];

/* Remove the p-th fare (p counts from 1) by moving every later fare one box to the left.
   Change the array a itself and return the new size: main prints the first new_size boxes. */
int delete_at(int *a, int size, int p) {
    /* TODO: your code here */
    return size;
}

int main(void) {
    int n, p;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &p);
    int new_size = delete_at(a, n, p);
    for (int i = 0; i < new_size; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
