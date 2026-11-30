#include <stdio.h>

static int a[100000];

/* read walks over every box; write is the next box for a value we keep.
   Kept values are copied forward in order, then the tail is filled with zeros. */
void move_zeros_to_end(int *a, int n) {
    int write = 0;
    for (int read = 0; read < n; read++) {
        if (a[read] != 0) {
            a[write] = a[read];
            write++;
        }
    }
    for (int i = write; i < n; i++) {
        a[i] = 0;
    }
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
