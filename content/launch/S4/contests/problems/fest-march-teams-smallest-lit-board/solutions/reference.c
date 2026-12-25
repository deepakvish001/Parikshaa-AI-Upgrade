#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest OR of the k team codes. */
int smallest_board(int k, const int* a, int n) {
    int answer = 0;
    for (int i = 0; i < n; i++) answer |= a[i];
    for (int bit = 29; bit >= 0; bit--) {
        if (!(answer >> bit & 1)) continue;
        int limit = answer & ~(1 << bit);
        int prefix = 0, places = 0;
        for (int i = 0; i < n; i++) {
            prefix ^= a[i];
            if ((prefix & ~limit) == 0) places++;
        }
        if (places >= k && (prefix & ~limit) == 0) answer = limit;
    }
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", smallest_board(k, a, n));
    free(a);
    return 0;
}
