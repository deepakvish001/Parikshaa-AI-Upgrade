#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[0..n-1] are the hardnesses, tests[j] = {l, r}, 1-based. Fills answer[0..q-1]. */
void least_start(int n, const int* h, int q, const int (*tests)[2], long long* answer) {
    long long* gained = calloc(q, sizeof(long long));
    long long* total = calloc(n + 1, sizeof(long long));
    int* before = calloc(n + 1, sizeof(int)); /* before[i]: rocks of this group among the first i */
    int* smallest[17];
    for (int t = 0; t < 17; t++) smallest[t] = malloc(n * sizeof(int));
    for (int j = 0; j < q; j++) answer[j] = 0;
    for (int low = 1; low <= 1000000; low *= 2) {
        int many = 0;
        for (int i = 0; i < n; i++) {
            if (h[i] >= low && h[i] < 2 * low) {
                smallest[0][many] = h[i];
                total[many + 1] = total[many] + h[i];
                many++;
            }
            before[i + 1] = many;
        }
        for (int t = 1; (1 << t) <= many; t++) {
            int half = 1 << (t - 1);
            for (int i = 0; i + 2 * half <= many; i++) {
                int x = smallest[t - 1][i], y = smallest[t - 1][i + half];
                smallest[t][i] = x < y ? x : y;
            }
        }
        for (int j = 0; j < q; j++) {
            int a = before[tests[j][0] - 1], b = before[tests[j][1]];
            if (a == b) continue;
            int t = 31 - __builtin_clz(b - a);
            int x = smallest[t][a], y = smallest[t][b - (1 << t)];
            long long want = (x < y ? x : y) - gained[j];
            if (want > answer[j]) answer[j] = want;
            gained[j] += total[b] - total[a];
        }
    }
    for (int t = 0; t < 17; t++) free(smallest[t]);
    free(gained);
    free(total);
    free(before);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* h = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    int (*tests)[2] = malloc(q * sizeof(*tests));
    for (int j = 0; j < q; j++) scanf("%d %d", &tests[j][0], &tests[j][1]);
    long long* answer = malloc(q * sizeof(long long));
    least_start(n, h, q, (const int (*)[2])tests, answer);
    for (int j = 0; j < q; j++) printf("%lld\n", answer[j]);
    return 0;
}
