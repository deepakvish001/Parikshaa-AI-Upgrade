#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void kth_crowded(int n, int k, const int* parent, const int* r, int* answer) {
    int* best = (int*)calloc((size_t)(n + 1) * 10, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        best[i * 10] = r[i];
        len[i] = 1;
    }
    for (int i = n; i > 0; i--) {
        answer[i] = len[i] >= k ? best[i * 10 + k - 1] : -1;
        if (i > 1) {
            int p = parent[i];
            for (int j = 0; j < len[i]; j++) {
                int v = best[i * 10 + j];
                int at = len[p];
                while (at > 0 && best[p * 10 + at - 1] < v) at--;
                if (at >= k) continue;
                if (len[p] < k) len[p]++;
                for (int t = len[p] - 1; t > at; t--) best[p * 10 + t] = best[p * 10 + t - 1];
                best[p * 10 + at] = v;
            }
        }
    }
    free(best);
    free(len);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* r = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &r[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    kth_crowded(n, k, parent, r, answer);
    for (int i = 1; i <= n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(r);
    free(parent);
    free(answer);
    return 0;
}
