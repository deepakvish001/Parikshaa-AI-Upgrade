#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* shelves holds the room row by row (n * m numbers). Return the largest total. */
long long best_gather(int n, int m, const int* shelves, int k) {
    const long long low = -1000000000000000LL;
    long long* best = (long long*)malloc(n * sizeof(long long));
    long long* next = (long long*)malloc(n * sizeof(long long));
    long long* key = (long long*)malloc(n * sizeof(long long));
    long long* run = (long long*)calloc(n + 1, sizeof(long long));
    int* window = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) best[i] = low;
    best[0] = 0;
    for (int j = 0; j < m; j++) {
        for (int i = 0; i < n; i++) run[i + 1] = run[i] + shelves[i * m + j];
        for (int i = 0; i < n; i++) next[i] = low;
        for (int down = 0; down < 2; down++) {
            for (int i = 0; i < n; i++) key[i] = down ? best[i] - run[i] : best[i] + run[i + 1];
            int head = 0, tail = 0;
            for (int step = 0; step < n; step++) {
                int leave = down ? step : n - 1 - step;
                while (tail > head && key[window[tail - 1]] <= key[leave]) tail--;
                window[tail++] = leave;
                if (abs(leave - window[head]) > k) head++;
                long long value = key[window[head]] + (down ? run[leave + 1] : -run[leave]);
                if (value > next[leave]) next[leave] = value;
            }
        }
        for (int i = 0; i < n; i++) best[i] = next[i];
    }
    long long answer = best[n - 1];
    free(best);
    free(next);
    free(key);
    free(run);
    free(window);
    return answer;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* shelves = (int*)malloc((size_t)n * m * sizeof(int));
    for (int i = 0; i < n * m; i++) scanf("%d", &shelves[i]);
    printf("%lld\n", best_gather(n, m, shelves, k));
    free(shelves);
    return 0;
}
