#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total(const long long* t, int i) {
    long long s = 0;
    for (; i > 0; i -= i & -i) s += t[i];
    return s;
}

/* log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based. Write the sums in answer. */
void total_span(int n, const int* log, int q, const int* ls, const int* rs, long long* answer) {
    long long* tree = calloc(n + 1, sizeof(long long));
    int* head = malloc((n + 1) * sizeof(int));
    int* link = malloc(q * sizeof(int));
    int* last = calloc(100001, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < q; j++) {
        link[j] = head[rs[j]];
        head[rs[j]] = j;
    }
    for (int r = 1; r <= n; r++) {
        int p = last[log[r - 1]];
        last[log[r - 1]] = r;
        if (p > 0) {
            int gap = r - p;
            for (int i = p; i <= n; i += i & -i) tree[i] += gap;
        }
        for (int j = head[r]; j >= 0; j = link[j]) answer[j] = total(tree, r) - total(tree, ls[j] - 1);
    }
    free(tree); free(head); free(link); free(last);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* log = malloc(n * sizeof(int));
    int* ls = malloc(q * sizeof(int));
    int* rs = malloc(q * sizeof(int));
    long long* answer = malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &log[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &ls[i], &rs[i]);
    total_span(n, log, q, ls, rs, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    return 0;
}
