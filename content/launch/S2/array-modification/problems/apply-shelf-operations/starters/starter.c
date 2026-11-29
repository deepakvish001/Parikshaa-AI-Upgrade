#include <stdio.h>

static int a[4000];

/* Put x so that it becomes value number p (p counts from 1). Shift the values from
   the end to make a hole, then return the new size. */
int insert_at(int *a, int size, int p, int x) {
    /* TODO: your code here */
    return size;
}

/* Remove value number p (p counts from 1). Shift the values after it one box left,
   then return the new size. */
int delete_at(int *a, int size, int p) {
    /* TODO: your code here */
    return size;
}

/* Reverse only the boxes in use: a[0] to a[size - 1]. */
void reverse_shelf(int *a, int size) {
    /* TODO: your code here */
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int size = n;
    for (int t = 0; t < q; t++) {
        char op[4];
        int p, x;
        scanf("%3s", op);
        if (op[0] == 'I') {
            scanf("%d %d", &p, &x);
            size = insert_at(a, size, p, x);
        } else if (op[0] == 'D') {
            scanf("%d", &p);
            size = delete_at(a, size, p);
        } else {
            reverse_shelf(a, size);
        }
    }
    for (int i = 0; i < size; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
