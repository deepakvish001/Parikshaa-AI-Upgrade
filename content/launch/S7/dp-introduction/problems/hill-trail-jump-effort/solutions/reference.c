#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int least_effort(int k, const int* h, int n) {
    int* effort = (int*)calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) {
        int best = 1000000000;
        for (int j = i - 1; j >= 0 && j >= i - k; j--) {
            int now = effort[j] + abs(h[i] - h[j]);
            if (now < best) best = now;
        }
        effort[i] = best;
    }
    int answer = effort[n - 1];
    free(effort);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", least_effort(k, h, n));
    free(h);
    return 0;
}
