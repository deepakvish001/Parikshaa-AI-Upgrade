#include <stdio.h>
#include <stdlib.h>

static int a[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* Number v owns index v - 1. Seeing v makes a[v - 1] negative; read v with abs(). */
    for (int i = 0; i < n; i++) {
        int v = abs(a[i]);
        if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
    }
    /* A cell that is still positive was never marked: its number i + 1 is on no badge. */
    int printed = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > 0) {
            printf(printed ? " %d" : "%d", i + 1);
            printed = 1;
        }
    }
    if (!printed) printf("NONE");
    printf("\n");
    return 0;
}
