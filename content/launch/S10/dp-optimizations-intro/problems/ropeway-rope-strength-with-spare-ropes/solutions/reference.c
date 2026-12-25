#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Levels 1..n, k ropes, a hours when a rope holds, b hours when it snaps. Returns the hours that are always enough. */
int quickest_test(int n, int k, int a, int b) {
    int need = n + 1;
    int longest = a > b ? a : b;
    int size = longest + 1;
    static int seen[31][101];
    for (int c = 0; c <= k; c++)
        for (int s = 0; s < size; s++) seen[c][s] = 1;
    int t = 0;
    while (seen[k][t % size] < need) {
        t++;
        int now = t % size;
        for (int c = 1; c <= k; c++) {
            int total = 1;
            if (t >= longest) {
                total = seen[c][(t - a) % size] + seen[c - 1][(t - b) % size];
                if (total > need) total = need;
            }
            seen[c][now] = total;
        }
    }
    return t;
}

int main(void) {
    int n, k, a, b;
    if (scanf("%d %d %d %d", &n, &k, &a, &b) != 4) return 0;
    printf("%d\n", quickest_test(n, k, a, b));
    return 0;
}
