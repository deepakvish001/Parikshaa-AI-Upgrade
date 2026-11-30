#include <stdio.h>

static int a[100000];

/* Copy every reading we keep to box w, the next free box at the front. Returns how many were kept. */
int clean_list(int *a, int n) {
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) continue;
        a[w] = a[i];
        w++;
    }
    return w;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int w = clean_list(a, n);
    printf("%d\n", w);
    for (int i = 0; i < w; i++) {
        if (i > 0) putchar(' ');
        printf("%d", a[i]);
    }
    putchar('\n');
    return 0;
}
