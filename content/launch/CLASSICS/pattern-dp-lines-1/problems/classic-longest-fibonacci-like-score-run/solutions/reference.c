#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_sum_run(const int* scores, int n) {
    int* length = (int*)calloc((size_t)n * n, sizeof(int));
    int best = 0;
    for (int k = 2; k < n; k++) {
        int i = 0, j = k - 1;
        int target = scores[k];
        while (i < j) {
            int total = scores[i] + scores[j];
            if (total < target) i++;
            else if (total > target) j--;
            else {
                int before = length[(size_t)i * n + j];
                int size = (before > 2 ? before : 2) + 1;
                length[(size_t)j * n + k] = size;
                if (size > best) best = size;
                i++;
                j--;
            }
        }
    }
    free(length);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* scores = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &scores[i]);
    printf("%d\n", longest_sum_run(scores, n));
    free(scores);
    return 0;
}
