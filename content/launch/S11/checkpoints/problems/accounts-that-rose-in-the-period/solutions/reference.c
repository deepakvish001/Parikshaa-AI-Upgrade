#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* account[i], balance[i] for i = 1..n; ql[k], qr[k] are the periods. Writes one count for each into answer. */
void risen_accounts(int n, int q, const int* account, const int* balance, const int* ql, const int* qr, int* answer) {
    int *prv = calloc(n + 2, sizeof(int)), *last = calloc(n + 2, sizeof(int)), *tree = calloc(n + 2, sizeof(int));
    int *top = calloc(n + 2, sizeof(int)), *under = calloc(n + 2, sizeof(int));
    int *open_head = calloc(n + 2, sizeof(int)), *open_next = calloc(n + 2, sizeof(int));
    int *ask_head = calloc(n + 2, sizeof(int)), *ask_next = calloc(q + 2, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int a = account[i];
        prv[i] = last[a];
        last[a] = i;
        while (top[a] != 0 && balance[top[a]] < balance[i]) {
            int j = top[a];
            top[a] = under[j];
            open_next[j] = open_head[i];
            open_head[i] = j;
        }
        under[i] = top[a];
        top[a] = i;
    }
    for (int k = 0; k < q; k++) {
        ask_next[k + 1] = ask_head[qr[k]];
        ask_head[qr[k]] = k + 1;
    }
    for (int r = 1; r <= n; r++) {
        for (int i = open_head[r]; i != 0; i = open_next[i]) {
            for (int p = prv[i] + 1; p <= n; p += p & -p) tree[p] += 1;
            for (int p = i + 1; p <= n; p += p & -p) tree[p] -= 1;
        }
        for (int e = ask_head[r]; e != 0; e = ask_next[e]) {
            int total = 0;
            for (int p = ql[e - 1]; p > 0; p &= p - 1) total += tree[p];
            answer[e - 1] = total;
        }
    }
    free(prv); free(last); free(tree); free(top); free(under);
    free(open_head); free(open_next); free(ask_head); free(ask_next);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *account = calloc(n + 1, sizeof(int)), *balance = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &account[i], &balance[i]);
    int *ql = calloc(q, sizeof(int)), *qr = calloc(q, sizeof(int)), *answer = calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &ql[k], &qr[k]);
    risen_accounts(n, q, account, balance, ql, qr, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    free(account); free(balance); free(ql); free(qr); free(answer);
    return 0;
}
