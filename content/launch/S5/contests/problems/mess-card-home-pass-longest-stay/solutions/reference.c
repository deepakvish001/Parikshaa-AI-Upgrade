#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of days in the longest possible run into best and its first day into first. */
void longest_run(int n, const int* c, int m, long long budget, int* best, int* first) {
    long long* before = (long long*)malloc((n + 1) * sizeof(long long));
    long long* sums = (long long*)malloc(n * sizeof(long long));
    int* starts = (int*)malloc(n * sizeof(int));
    before[0] = 0;
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + c[i];
    int head = 0, tail = 0, left = 0;
    *best = 0;
    *first = 0;
    for (int right = 0; right < n; right++) {
        int start = right - m + 1;
        if (start >= 0) {
            long long saved = before[right + 1] - before[start];
            while (tail > head && sums[tail - 1] <= saved) tail--;
            sums[tail] = saved;
            starts[tail++] = start;
        }
        while (tail > head && starts[head] < left) head++;
        while (right - left + 1 > m && before[right + 1] - before[left] - sums[head] > budget) {
            left++;
            while (starts[head] < left) head++;
        }
        if (right - left + 1 > *best) {
            *best = right - left + 1;
            *first = left + 1;
        }
    }
    free(before);
    free(sums);
    free(starts);
}

int main(void) {
    int n, m, best, first;
    long long budget;
    if (scanf("%d %d %lld", &n, &m, &budget) != 3) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    longest_run(n, c, m, budget, &best, &first);
    printf("%d %d\n", best, first);
    free(c);
    return 0;
}
