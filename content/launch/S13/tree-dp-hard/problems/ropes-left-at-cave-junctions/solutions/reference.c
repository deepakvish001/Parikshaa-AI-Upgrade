#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Write the n answers to answer[1..n]. */
void best_plans(int n, int ropes, const int* up, const long long* worth, long long* answer) {
    size_t bytes = (size_t)(n + 1) * sizeof(long long);
    /* below: best plan of v's own side with one rope less. beyond: the same for the parent's side. */
    long long* below = (long long*)calloc(n + 1, sizeof(long long));
    long long* beyond = (long long*)calloc(n + 1, sizeof(long long));
    long long* now_below = (long long*)calloc(n + 1, sizeof(long long));
    long long* now_beyond = (long long*)calloc(n + 1, sizeof(long long));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* first = (long long*)calloc(n + 1, sizeof(long long));
    long long* second = (long long*)calloc(n + 1, sizeof(long long));
    int* who = (int*)calloc(n + 1, sizeof(int));
    int levels = ropes < 16 ? ropes : 16;
    for (int level = 0; level <= levels; level++) {
        memcpy(total, worth, bytes);
        memset(first, 0, bytes);
        memset(second, 0, bytes);
        memset(who, 0, (size_t)(n + 1) * sizeof(int));
        for (int v = n; v >= 1; v--) {
            long long now = total[v] + first[v];
            now_below[v] = now;
            int p = up[v];
            long long extra = now - below[v];
            total[p] += below[v];
            if (extra > first[p]) {
                second[p] = first[p];
                first[p] = extra;
                who[p] = v;
            } else if (extra > second[p]) {
                second[p] = extra;
            }
        }
        for (int v = 2; v <= n; v++) {
            int p = up[v];
            long long now = total[p] - below[v] + (who[p] == v ? second[p] : first[p]);
            now_beyond[v] = now;
            long long extra = now - beyond[v];
            total[v] += beyond[v];
            if (extra > first[v]) {
                second[v] = first[v];
                first[v] = extra;
                who[v] = 0;
            } else if (extra > second[v]) {
                second[v] = extra;
            }
        }
        memcpy(below, now_below, bytes);
        memcpy(beyond, now_beyond, bytes);
        for (int v = 1; v <= n; v++) answer[v] = total[v] + first[v];
    }
    free(below);
    free(beyond);
    free(now_below);
    free(now_beyond);
    free(total);
    free(first);
    free(second);
    free(who);
}

int main(void) {
    int n, ropes;
    if (scanf("%d %d", &n, &ropes) != 2) return 0;
    long long* worth = (long long*)calloc(n + 1, sizeof(long long));
    long long* answer = (long long*)calloc(n + 1, sizeof(long long));
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &worth[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    best_plans(n, ropes, up, worth, answer);
    for (int i = 1; i <= n; i++) printf("%lld%c", answer[i], i < n ? ' ' : '\n');
    free(worth);
    free(answer);
    free(up);
    return 0;
}
