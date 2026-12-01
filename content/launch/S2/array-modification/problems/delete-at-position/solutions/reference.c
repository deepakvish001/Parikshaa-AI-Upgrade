#include <stdio.h>

static int a[100000];

/* Close the hole at box p - 1: every value after it moves one box to the LEFT,
   starting next to the hole. Returns the new size, one less than before. */
int delete_at(int *a, int size, int p) {
    int pos = p - 1;
    for (int i = pos; i < size - 1; i++) {
        a[i] = a[i + 1];
    }
    size--;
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
