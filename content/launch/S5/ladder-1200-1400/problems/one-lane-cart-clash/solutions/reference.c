#include <stdio.h>
#include <stdlib.h>

/* Leaves the safe carts in st[0..returned size-1], in road order. */
int carts_left(const int* carts, int n, int* st) {
    int size = 0;
    for (int i = 0; i < n; i++) {
        int v = carts[i];
        int alive = 1;
        while (alive && v < 0 && size > 0 && st[size - 1] > 0) {
            int top = st[size - 1];
            if (top < -v) {
                size--;
            } else if (top == -v) {
                size--;
                alive = 0;
            } else {
                alive = 0;
            }
        }
        if (alive) st[size++] = v;
    }
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* carts = malloc(sizeof(int) * n);
    int* st = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &carts[i]);
    int m = carts_left(carts, n, st);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", st[i]);
    if (m > 0) printf("\n");
    free(carts);
    free(st);
    return 0;
}
