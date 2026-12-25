#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* use[0..n-1]. Returns the length and writes the first hour, counted from 1. */
int longest_run(int n, int k, long long budget, const int* use, int* first) {
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + use[i];
    int* starts = (int*)malloc(n * sizeof(int));
    int head = 0, tail = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int s = right - k + 1;
        if (s >= 0) {
            while (tail > head && pre[starts[tail - 1] + k] - pre[starts[tail - 1]] <= pre[s + k] - pre[s]) tail--;
            starts[tail++] = s;
        }
        while (right - left + 1 > k) {
            while (starts[head] < left) head++;
            int top = starts[head];
            if (pre[right + 1] - pre[left] - (pre[top + k] - pre[top]) <= budget) break;
            left++;
        }
        if (right - left + 1 > best) {
            best = right - left + 1;
            *first = left + 1;
        }
    }
    free(pre);
    free(starts);
    return best;
}

int main(void) {
    int n, k;
    long long budget;
    if (scanf("%d %d %lld", &n, &k, &budget) != 3) return 0;
    int* use = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &use[i]);
    int first;
    int length = longest_run(n, k, budget, use, &first);
    printf("%d %d\n", length, first);
    free(use);
    return 0;
}
