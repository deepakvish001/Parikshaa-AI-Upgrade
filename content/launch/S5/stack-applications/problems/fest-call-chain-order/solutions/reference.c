#include <stdio.h>
#include <stdlib.h>

/* The juniors of v are kid[start[v]], ..., kid[start[v + 1] - 1], in increasing order
   (a counting sort by parent, filled with i = 2, 3, ..., n). */
static int par[100005], start[100005], kid[100005], fill_pos[100005];
static int st[100005], order_[100005];

/* Preorder with our own stack: pop a person, record the call, push the juniors in
   DECREASING order so the smallest is on top. */
void call_order(int n) {
    int sz = 0, cnt = 0;
    st[sz++] = 1;
    while (sz > 0) {
        int u = st[--sz];
        order_[cnt++] = u;
        for (int k = start[u + 1] - 1; k >= start[u]; k--) st[sz++] = kid[k];
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 2; i <= n; i++) {
        scanf("%d", &par[i]);
        start[par[i] + 1]++;
    }
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int v = 0; v <= n + 1; v++) fill_pos[v] = start[v];
    for (int i = 2; i <= n; i++) kid[fill_pos[par[i]]++] = i;
    call_order(n);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", order_[i]);
    printf("\n");
    return 0;
}
