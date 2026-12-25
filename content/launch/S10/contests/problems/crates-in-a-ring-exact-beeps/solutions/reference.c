#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the crates 1..n in ring order into order and returns n, or returns 0 if there is none. */
int beep_ring(int n, int k, int* order) {
    if (k % 2 || k < 2 || k > 2 * (n / 2)) return 0;
    int at = 0;
    for (int x = 1; x <= k - 2; x++) order[at++] = x;
    for (int x = k - 1; x <= n; x += 2) order[at++] = x;
    for (int x = k; x <= n; x += 2) order[at++] = x;
    return at;
}

int main(void) {
    static int order[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        int size = beep_ring(n, k, order);
        if (size == 0) printf("-1");
        for (int i = 0; i < size; i++) printf(i ? " %d" : "%d", order[i]);
        printf("\n");
    }
    return 0;
}
