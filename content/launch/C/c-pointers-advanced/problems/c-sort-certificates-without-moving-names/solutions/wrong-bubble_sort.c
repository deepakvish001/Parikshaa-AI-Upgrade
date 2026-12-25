#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define W 12

static int by_name(const void *x, const void *y) {
    const char *a = *(const char *const *)x;
    const char *b = *(const char *const *)y;
    int s = strcmp(a, b);
    if (s != 0) return s;
    return a > b ? -1 : a < b;
}

void make_order(const char *order[], char reg[][W], int n) {
    for (int i = 0; i < n; i++) order[i] = reg[i];
    for (int pass = 0; pass < n; pass++)
        for (int i = 0; i + 1 < n - pass; i++)
            if (by_name(&order[i], &order[i + 1]) > 0) {
                const char *keep = order[i];
                order[i] = order[i + 1];
                order[i + 1] = keep;
            }
}

int main(void) {
    static char reg[40000][W];
    static const char *order[40000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%11s", reg[i]);
    make_order(order, reg, n);
    for (int i = 0; i < n; i++) {
        if (i) putchar(' ');
        if (order[i] == NULL) printf("none");
        else printf("%d", (int)((order[i] - (const char *)reg) / W) + 1);
    }
    putchar('\n');
    return 0;
}
