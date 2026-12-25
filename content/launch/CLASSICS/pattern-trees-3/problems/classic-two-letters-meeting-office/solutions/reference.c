#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] is the office above office i, or 0; up is indexed 1..n. Returns the first shared office, or 0. */
int meeting_office(const int* up, int a, int b) {
    int x = a, y = b;
    while (x != y) {
        x = x ? up[x] : b;
        y = y ? up[y] : a;
    }
    return x;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &up[i]);
    while (q--) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) break;
        printf("%d\n", meeting_office(up, a, b));
    }
    free(up);
    return 0;
}
