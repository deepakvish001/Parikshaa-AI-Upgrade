#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the three first shots, numbered from 1, into answer. */
void best_three_blocks(const int* scores, int n, int k, int* answer) {
    int blocks = n - k + 1;
    long long* window = (long long*)malloc(blocks * sizeof(long long));
    int* left = (int*)malloc(blocks * sizeof(int));
    int* right = (int*)malloc(blocks * sizeof(int));
    long long running = 0;
    for (int i = 0; i < k; i++) running += scores[i];
    window[0] = running;
    for (int i = 1; i < blocks; i++) {
        running += scores[i + k - 1] - scores[i - 1];
        window[i] = running;
    }
    left[0] = 0;
    for (int i = 1; i < blocks; i++) left[i] = window[i] > window[left[i - 1]] ? i : left[i - 1];
    right[blocks - 1] = blocks - 1;
    for (int i = blocks - 2; i >= 0; i--) right[i] = window[i] >= window[right[i + 1]] ? i : right[i + 1];
    long long best = 0;
    for (int mid = k; mid < blocks - k; mid++) {
        int first = left[mid - k];
        int last = right[mid + k];
        long long total = window[first] + window[mid] + window[last];
        if (total > best) {
            best = total;
            answer[0] = first + 1;
            answer[1] = mid + 1;
            answer[2] = last + 1;
        }
    }
    free(window);
    free(left);
    free(right);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* scores = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &scores[i]);
    int answer[3];
    best_three_blocks(scores, n, k, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    free(scores);
    return 0;
}
