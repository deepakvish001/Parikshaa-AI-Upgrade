#include <stdio.h>

void exchange(int *a, int *b) {
    if (*a > *b) return;
    int keep = *a;
    *a = *b;
    *b = keep;
}

int stall[1001];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++)
        if (scanf("%d", &stall[i]) != 1) return 0;
    while (q--) {
        int i, j;
        if (scanf("%d %d", &i, &j) != 2) return 0;
        exchange(&stall[i], &stall[j]);
    }
    for (int i = 1; i <= n; i++) printf(i < n ? "%d " : "%d\n", stall[i]);
    return 0;
}
