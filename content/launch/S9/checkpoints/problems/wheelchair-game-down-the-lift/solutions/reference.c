#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the number of wheelchairs on floor i. Return the number of winning first moves. */
int winning_moves(int n, int k, const int* a) {
    int x = 0;
    for (int i = 0; i < n; i++)
        if ((i / k) % 2 == 1) x ^= a[i];
    if (x == 0) return 0;
    int moves = 0;
    for (int i = k; i < n; i++) {
        if ((i / k) % 2 == 1) {
            if ((a[i] ^ x) < a[i]) moves++;
        } else {
            long long t = (long long)(a[i - k] ^ x) - a[i - k];
            if (t >= 1 && t <= a[i]) moves++;
        }
    }
    return moves;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", winning_moves(n, k, a));
    return 0;
}
