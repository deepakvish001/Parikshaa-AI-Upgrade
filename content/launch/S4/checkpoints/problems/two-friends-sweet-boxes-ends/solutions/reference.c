#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest number of boxes. */
int most_boxes(long long d, const int* w, int n) {
    long long* left = (long long*)calloc(n + 1, sizeof(long long));
    long long* right = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        left[i + 1] = left[i] + w[i];
        right[i + 1] = right[i] + w[n - 1 - i];
    }
    int best = 0, j = 0;
    for (int i = 0; i <= n; i++) {
        while (j < n && right[j + 1] <= left[i] + d) j++;
        int take = j < n - i ? j : n - i;
        if (right[take] >= left[i] - d && i + take > best) best = i + take;
    }
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", most_boxes(d, w, n));
    free(w);
    return 0;
}
