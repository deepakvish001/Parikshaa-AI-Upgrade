#include <stdio.h>
#include <stdlib.h>

/* Turns every arrow of the chain from head around and returns the new head (0 = empty chain). */
int reverse_chain(int *nxt, int head) {
    int prev = 0, cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

/* val[i] is the digit on slip i, nxt[i] the next slip (0 = none), most significant digit first.
   Slots free_slot, free_slot + 1, ... are unused: the slips of the sum are made there. */
int add_lists(int *val, int *nxt, int head_a, int head_b, int free_slot) {
    int a = reverse_chain(nxt, head_a), b = reverse_chain(nxt, head_b); /* units digit first */
    int dummy = free_slot++;
    nxt[dummy] = 0;
    int tail = dummy, carry = 0;
    while (a != 0 || b != 0 || carry != 0) {
        int s = carry;
        if (a != 0) { s += val[a]; a = nxt[a]; }
        if (b != 0) { s += val[b]; b = nxt[b]; }
        int node = free_slot++;
        val[node] = s % 10;
        nxt[node] = 0;
        carry = s / 10;
        nxt[tail] = node;
        tail = node;
    }
    return reverse_chain(nxt, nxt[dummy]); /* back to most significant digit first */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, ha, m, hb;
        scanf("%d %d", &n, &ha);
        int *av = malloc(sizeof(int) * n), *an = malloc(sizeof(int) * n);
        for (int i = 0; i < n; i++) scanf("%d", &av[i]);
        for (int i = 0; i < n; i++) scanf("%d", &an[i]);
        scanf("%d %d", &m, &hb);
        int *bv = malloc(sizeof(int) * m), *bn = malloc(sizeof(int) * m);
        for (int j = 0; j < m; j++) scanf("%d", &bv[j]);
        for (int j = 0; j < m; j++) scanf("%d", &bn[j]);
        int size = n + m + (n > m ? n : m) + 3;
        int *val = calloc(size, sizeof(int)), *nxt = calloc(size, sizeof(int));
        for (int i = 0; i < n; i++) { val[i + 1] = av[i]; nxt[i + 1] = an[i]; }
        for (int j = 0; j < m; j++) { val[n + j + 1] = bv[j]; nxt[n + j + 1] = bn[j] ? bn[j] + n : 0; }
        int head = add_lists(val, nxt, ha, hb + n, n + m + 1);
        char *line = malloc(size + 2);
        int len = 0;
        for (int cur = head; cur != 0; cur = nxt[cur]) line[len++] = (char)('0' + val[cur]);
        line[len++] = '\n';
        line[len] = '\0';
        fputs(line, stdout);
        free(av); free(an); free(bv); free(bn); free(val); free(nxt); free(line);
    }
    return 0;
}
