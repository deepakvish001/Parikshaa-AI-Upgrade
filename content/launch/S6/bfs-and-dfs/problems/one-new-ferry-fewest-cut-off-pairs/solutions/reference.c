#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_number(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Returns the fewest cut off pairs after adding at most one ferry. */
long long cut_off_pairs(int n, int m, const int* u, const int* v) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* seen = calloc(n + 1, sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    int* sizes = malloc((n + 1) * sizeof(int));
    int e = 0, groups = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        int top = 0, members = 0;
        todo[top++] = start;
        while (top > 0) {
            int x = todo[--top];
            members++;
            for (int k = head[x]; k >= 0; k = nxt[k])
                if (!seen[to[k]]) {
                    seen[to[k]] = 1;
                    todo[top++] = to[k];
                }
        }
        sizes[groups++] = members;
    }
    qsort(sizes, groups, sizeof(int), by_number);
    if (groups > 1) {
        sizes[groups - 1] += sizes[groups - 2];
        sizes[groups - 2] = 0;
    }
    long long answer = (long long)n * (n - 1) / 2;
    for (int i = 0; i < groups; i++) answer -= (long long)sizes[i] * (sizes[i] - 1) / 2;
    free(head); free(nxt); free(to); free(seen); free(todo); free(sizes);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", cut_off_pairs(n, m, u, v));
    free(u); free(v);
    return 0;
}
