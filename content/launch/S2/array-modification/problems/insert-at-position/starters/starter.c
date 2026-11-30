#include <stdio.h>

static int a[100001];

/* a holds size heights and has one free box at the end.
   Put x so that it becomes the p-th pot (p counts from 1), shifting the rest one box right.
   Change the array a itself: main prints all size + 1 boxes. */
void insert_at(int *a, int size, int p, int x) {
    /* TODO: your code here */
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
