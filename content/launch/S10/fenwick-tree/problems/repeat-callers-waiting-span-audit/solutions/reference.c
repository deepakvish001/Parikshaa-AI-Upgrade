#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* log: the n house numbers. Audit k is l[k]..r[k]. Write its answer in answer[k]. */
void waiting_span(int n, const int* log, int q, const int* l, const int* r, long long* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int k = 0; k < q; k++) {
        next[k] = head[r[k]];
        head[r[k]] = k;
    }
    long long* tree = (long long*)calloc(n + 1, sizeof(long long));
    int* seen = (int*)calloc(100001, sizeof(int));
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        int house = log[i - 1], p = seen[house];
        if (p) {
            int gap = i - p;
            total += gap;
            for (int j = p; j <= n; j += j & -j) tree[j] += gap;
        }
        seen[house] = i;
        for (int k = head[i]; k >= 0; k = next[k]) {
            long long before = 0;
            for (int j = l[k] - 1; j; j &= j - 1) before += tree[j];
            answer[k] = total - before;
        }
    }
    free(head);
    free(next);
    free(tree);
    free(seen);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* log = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &log[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    long long* answer = (long long*)calloc(q, sizeof(long long));
    waiting_span(n, log, q, l, r, answer);
    for (int k = 0; k < q; k++) printf("%lld ", answer[k]);
    printf("\n");
    return 0;
}
