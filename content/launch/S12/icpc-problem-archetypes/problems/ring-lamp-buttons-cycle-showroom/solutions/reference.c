#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s[i] is '1' if lamp i is on. Returns the fewest presses, or -1. */
int fewest_presses(int n, int k, const char* s) {
    int* x = (int*)calloc(n, sizeof(int));
    int* seen = (int*)calloc(n, sizeof(int));
    int total = 0, classes = 0, cheapest = n;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        classes++;
        int length = 1, ones = 0;
        for (int i = (start + k) % n; i != start; i = (i + k) % n) {
            seen[i] = 1;
            x[i] = x[(i - k + n) % n] ^ (s[i] != s[(i + n - 1) % n]);
            ones += x[i];
            length++;
        }
        if ((x[(start - k + n) % n] ^ (s[start] != s[(start + n - 1) % n])) != 0) return -1;
        total += ones < length - ones ? ones : length - ones;
        int gap = abs(length - 2 * ones);
        if (gap < cheapest) cheapest = gap;
    }
    int first = 0;
    for (int j = 0; j < k; j++) first ^= x[(n - j) % n];
    int* count_of = (int*)calloc(classes, sizeof(int));
    for (int i = 0; i < n; i++) count_of[i % classes] += x[i];
    int flipped = 0;
    for (int r = 0; r < classes; r++)
        if (n / classes - count_of[r] < count_of[r]) flipped ^= 1;
    int per_class = k / classes;
    free(x);
    free(seen);
    free(count_of);
    if ((first ^ (per_class & flipped) ^ (s[0] - '0')) != 0) {
        if (per_class % 2 == 0) return -1;
        total += cheapest;
    }
    return total;
}

int main(void) {
    int n, k;
    static char s[200005];
    if (scanf("%d %d %200004s", &n, &k, s) != 3) return 0;
    printf("%d\n", fewest_presses(n, k, s));
    return 0;
}
