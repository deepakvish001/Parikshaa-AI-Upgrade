#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest bars that can be left after welding. */
int fewest_bars(const int* grade, int n) {
    int* can = (int*)calloc((size_t)n * n, sizeof(int));
    for (int l = n - 1; l >= 0; l--) {
        can[l * n + l] = 1 << grade[l];
        for (int r = l + 1; r < n; r++) {
            int got = 0;
            for (int m = l; m < r; m++) {
                int a = can[l * n + m], b = can[(m + 1) * n + r];
                got |= ((a & b) | (a & (b << 1)) | ((a << 1) & b)) << 1;
            }
            can[l * n + r] = got;
        }
    }
    int* best = (int*)calloc(n + 1, sizeof(int));
    for (int l = n - 1; l >= 0; l--) {
        best[l] = n;
        for (int r = l; r < n; r++)
            if (can[l * n + r] && 1 + best[r + 1] < best[l]) best[l] = 1 + best[r + 1];
    }
    int answer = best[0];
    free(can);
    free(best);
    return answer;
}

int main(void) {
    int n;
    static int grade[505];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &grade[i]) != 1) return 0;
    printf("%d\n", fewest_bars(grade, n));
    return 0;
}
