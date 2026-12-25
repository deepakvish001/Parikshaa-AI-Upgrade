#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007

/* out[i] receives the total for queries[i] */
void total_scores(const int* queries, int q, int* out) {
    int top = 0;
    for (int i = 0; i < q; i++)
        if (queries[i] > top) top = queries[i];
    top += 2;
    int* bell = (int*)malloc((top + 1) * sizeof(int));
    int* row = (int*)malloc((top + 1) * sizeof(int));
    int* next = (int*)malloc((top + 1) * sizeof(int));
    bell[0] = 1;
    row[0] = 1;
    for (int i = 1; i <= top; i++) {
        bell[i] = row[i - 1];
        next[0] = row[i - 1];
        for (int j = 0; j < i; j++) next[j + 1] = (next[j] + row[j]) % M;
        int* keep = row;
        row = next;
        next = keep;
    }
    for (int i = 0; i < q; i++) {
        int n = queries[i];
        out[i] = (int)(((bell[n + 2] - 2LL * bell[n + 1]) % M + M) % M);
    }
    free(bell);
    free(row);
    free(next);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* queries = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &queries[i]);
    total_scores(queries, q, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(queries);
    free(out);
    return 0;
}
