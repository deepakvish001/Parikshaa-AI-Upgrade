#include <stdio.h>

static int a[100000], b[100000];

/* Fill b with the playlist after k hours: the song from slot i goes k slots further on. */
void rotate_right(const int *a, int n, int k, int *b) {
    k = k % n;
    for (int i = 0; i < n; i++) {
        b[(i + k) % n] = a[i];
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    rotate_right(a, n, k, b);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", b[i]);
    printf("\n");
    return 0;
}
