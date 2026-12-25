#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a holds the n cups in order. Write the tower, bottom first, into tower and return its size. */
int cups_left(int n, const int* a, int* tower) {
    int* count = (int*)malloc(n * sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        int v = a[i];
        int c = (size > 0 && tower[size - 1] == v) ? count[size - 1] + 1 : 1;
        tower[size] = v;
        count[size] = c;
        size++;
        if (c == v) size -= v;
    }
    free(count);
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* tower = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    int size = cups_left(n, a, tower);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf(i ? " %d" : "%d", tower[i]);
    if (size > 0) printf("\n");
    free(a);
    free(tower);
    return 0;
}
