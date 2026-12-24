#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int block_steps(const char* a, const char* b, int k) {
    int n = strlen(a), m = strlen(b), w = m + 1;
    int* best = (int*)calloc((size_t)(n + 1) * w, sizeof(int));
    int* run = (int*)calloc(w, sizeof(int));
    int* stop = (int*)calloc(w, sizeof(int));
    for (int i = 1; i <= n; i++) {
        for (int j = m; j >= 1; j--) {
            int len = a[i - 1] == b[j - 1] ? run[j - 1] + 1 : 0;
            int value = 0;
            if (len >= k) {
                value = best[(i - k) * w + j - k] + k;
                if (len > k && stop[j - 1] + 1 > value) value = stop[j - 1] + 1;
            }
            run[j] = len;
            stop[j] = value;
        }
        for (int j = 1; j <= m; j++) {
            int top = best[(i - 1) * w + j];
            if (best[i * w + j - 1] > top) top = best[i * w + j - 1];
            if (stop[j] > top) top = stop[j];
            best[i * w + j] = top;
        }
    }
    int answer = best[n * w + m];
    free(best);
    free(run);
    free(stop);
    return answer;
}

int main(void) {
    int k;
    static char a[1100], b[1100];
    if (scanf("%d %1099s %1099s", &k, a, b) != 3) return 0;
    printf("%d\n", block_steps(a, b, k));
    return 0;
}
