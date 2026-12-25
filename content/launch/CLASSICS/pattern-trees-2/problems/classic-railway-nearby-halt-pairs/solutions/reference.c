#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[i] and right[i] are the next stations of station i, 0 for none. Returns the number of close pairs. */
long long leaf_pairs(int n, int d, const int* left, const int* right) {
    int(*far)[11] = calloc(n + 1, sizeof *far);
    long long pairs = 0;
    for (int node = n; node >= 1; node--) {
        if (!left[node] && !right[node]) {
            far[node][0] = 1;
            continue;
        }
        const int* one = far[left[node]];
        const int* two = far[right[node]];
        for (int k = 0; k + 1 < d; k++) far[node][k + 1] = one[k] + two[k];
        for (int a = 0; a + 1 < d; a++)
            for (int b = 0; a + b + 2 <= d; b++) pairs += (long long)one[a] * two[b];
    }
    free(far);
    return pairs;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &left[i], &right[i]);
    printf("%lld\n", leaf_pairs(n, d, left, right));
    return 0;
}
