#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of log entries of shift k (bags ql[k]..qr[k]) into answer[k]. */
void heavy_log(int n, const int* flight, const int* weight, int q, const int* ql, const int* qr, int* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc(q * sizeof(int));
    int* top = (int*)calloc(n + 1, sizeof(int));
    int* under = (int*)calloc(n + 1, sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int k = 0; k < q; k++) {
        link[k] = head[qr[k]];
        head[qr[k]] = k;
    }
    int marks = 0;
    for (int i = 1; i <= n; i++) {
        int at = top[flight[i - 1]];
        while (at > 0 && weight[at - 1] < weight[i - 1]) at = under[at];
        under[i] = at;
        top[flight[i - 1]] = i;
        if (at > 0) {
            marks++;
            for (int j = at; j <= n; j += j & -j) tree[j]++;
        }
        for (int k = head[i]; k >= 0; k = link[k]) {
            int before = 0;
            for (int j = ql[k] - 1; j > 0; j &= j - 1) before += tree[j];
            answer[k] = i - ql[k] + 1 - (marks - before);
        }
    }
    free(head);
    free(link);
    free(top);
    free(under);
    free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* flight = (int*)malloc(n * sizeof(int));
    int* weight = (int*)malloc(n * sizeof(int));
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &flight[i]);
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &ql[k], &qr[k]);
    heavy_log(n, flight, weight, q, ql, qr, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
