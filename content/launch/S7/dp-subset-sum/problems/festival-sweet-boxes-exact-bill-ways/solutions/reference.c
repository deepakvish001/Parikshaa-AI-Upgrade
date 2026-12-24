#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of sets of boxes with total price k, modulo 1000000007. */
int count_bills(int n, int k, const int* p) {
    static int ways[10001];
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = k; s >= p[i]; s--) {
            ways[s] = (ways[s] + ways[s - p[i]]) % 1000000007;
        }
    }
    return ways[k];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int p[100];
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%d\n", count_bills(n, k, p));
    return 0;
}
