#include <stdio.h>

static int a[4000];

/* Put x so that it becomes value number p (1-based). Shift from the end to make a hole. */
int insert_at(int *a, int size, int p, int x) {
    for (int i = size; i > p - 1; i--) a[i] = a[i - 1];
    a[p - 1] = x;
    return size + 1;
}

/* Remove value number p (1-based). Shift the values after it one box to the left. */
int delete_at(int *a, int size, int p) {
    for (int i = p - 1; i < size - 1; i++) a[i] = a[i + 1];
    return size - 1;
}

/* Reverse only the boxes in use: a[0..size - 1]. */
void reverse_shelf(int *a, int size) {
    int left = 0, right = size - 1;
    while (left < right) {
        int t = a[left];
        a[left] = a[right];
        a[right] = t;
        left++;
        right--;
    }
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
