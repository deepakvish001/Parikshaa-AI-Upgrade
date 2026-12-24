#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the lower and upper ticket for one passenger, -1 where there is none. */
void near_tickets(int n, const int* val, const int* left, const int* right, int x, int* low, int* high) {
    int node = 1;
    *low = -1;
    *high = -1;
    while (node != 0) {
        int here = val[node];
        if (here == x) {
            *low = x;
            *high = x;
            return;
        }
        if (here < x) {
            *low = here;
            node = right[node];
        } else {
            *high = here;
            node = left[node];
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int x, low, high;
        if (scanf("%d", &x) != 1) return 0;
        near_tickets(n, val, left, right, x, &low, &high);
        printf("%d %d\n", low, high);
    }
    return 0;
}
