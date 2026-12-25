#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up, coal and dust are indexed 1..n (up[1] = 0). Returns the largest total coal. */
long long best_blasts(int n, const int* up, const int* coal, const int* dust) {
    int* len = (int*)calloc(n + 1, sizeof(int));
    int* deep = (int*)calloc(n + 1, sizeof(int));
    int* pos = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) len[v] = 1, pos[v] = -1;
    for (int v = n; v >= 2; v--) {
        int p = up[v];
        after[v] = first[p];
        first[p] = v;
        if (len[v] + 1 > len[p]) {
            len[p] = len[v] + 1;
            deep[p] = v;
        }
    }
    int used = 0;
    for (int v = 1; v <= n; v++) {
        if (pos[v] < 0) {
            pos[v] = used;
            used += len[v];
        }
        if (deep[v]) pos[deep[v]] = pos[v] + 1;
    }
    long long* best = (long long*)calloc(used + 1, sizeof(long long));
    for (int v = n; v >= 1; v--) {
        long long* here = best + pos[v];
        for (int c = first[v]; c; c = after[c]) {
            if (c == deep[v]) continue;
            for (int d = 0; d < len[c]; d++) here[1 + d] += best[pos[c] + d];
        }
        long long skip = len[v] > 1 ? here[1] : 0;
        long long take = coal[v] + (dust[v] + 1 < len[v] ? here[1 + dust[v]] : 0);
        here[0] = take > skip ? take : skip;
    }
    long long answer = best[pos[1]];
    free(len); free(deep); free(pos); free(first); free(after); free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* coal = (int*)calloc(n + 1, sizeof(int));
    int* dust = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &coal[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &dust[i]);
    printf("%lld\n", best_blasts(n, up, coal, dust));
    free(up); free(coal); free(dust);
    return 0;
}
