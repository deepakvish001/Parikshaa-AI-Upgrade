#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int pot_lead(const int* v, int n) {
    int* best = (int*)malloc(n * sizeof(int));
    memcpy(best, v, n * sizeof(int));
    for (int i = n - 2; i >= 0; i--) {
        for (int j = i + 1; j < n; j++) {
            int left = v[i] - best[j];
            int right = v[j] - best[j - 1];
            best[j] = left > right ? left : right;
        }
    }
    int answer = best[n - 1];
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%d\n", pot_lead(v, n));
    free(v);
    return 0;
}
