#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Change a, which has n numbers, into the new line. */
void one_swap_down(int* a, int n) {
    int i = n - 2;
    while (i >= 0 && a[i] <= a[i + 1]) i--;
    if (i < 0) return;
    int best = i + 1;
    for (int j = i + 1; j < n; j++) {
        if (a[j] < a[i] && a[j] > a[best]) best = j;
    }
    int keep = a[i];
    a[i] = a[best];
    a[best] = keep;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    one_swap_down(a, n);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", a[i]);
    printf("\n");
    free(a);
    return 0;
}
