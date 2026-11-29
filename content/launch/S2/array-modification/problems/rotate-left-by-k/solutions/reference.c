#include <stdio.h>

static int a[100000], b[100000];

/* Fill b with the list after k days: box i holds the student who was k places further down. */
void rotate_left(const int *a, int n, int k, int *b) {
    k = k % n;
    for (int i = 0; i < n; i++) {
        b[i] = a[(i + k) % n];
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    rotate_left(a, n, k, b);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", b[i]);
    printf("\n");
    return 0;
}
