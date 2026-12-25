#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define W 12

// Write void make_order(const char *order[], char reg[][W], int n) here, with any helper it needs.
void make_order(const char *order[], char reg[][W], int n) {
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
