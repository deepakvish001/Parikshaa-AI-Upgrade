#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[i] and right[i] are the juniors of student i, 0 for none. Return 1 or 0. */
int is_complete(int n, const int* left, const int* right) {
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int size = 0, gap = 0, good = 1;
    order[size++] = 1;
    for (int i = 0; i < size && good; i++) {
        int kids[2] = {left[order[i]], right[order[i]]};
        for (int s = 0; s < 2; s++) {
            if (kids[s] == 0) {
                gap = 1;
            } else if (gap) {
                good = 0;
                break;
            } else {
                order[size++] = kids[s];
            }
        }
    }
    free(order);
    return good;
}

static int lc[60001], rc[60001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
        if (scanf("%d %d", &lc[i], &rc[i]) != 2) return 0;
    puts(is_complete(n, lc, rc) ? "YES" : "NO");
    return 0;
}
