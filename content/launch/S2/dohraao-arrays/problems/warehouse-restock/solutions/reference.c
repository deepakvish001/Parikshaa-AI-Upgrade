#include <stdio.h>

#define MAX_ID 1000

static int total[MAX_ID + 1];
static int seen[MAX_ID + 1];
static int ids[200000], qty[200000], low[MAX_ID];

/* Add up the quantity of every id, then put the ids that appeared with a total below r into low.
   Returns how many ids went into low. */
int restock_list(const int *ids, const int *qty, int n, long long r, int *low) {
    for (int k = 0; k < n; k++) {
        total[ids[k]] += qty[k];
        seen[ids[k]] = 1;
    }
    int cnt = 0;
    for (int id = 1; id <= MAX_ID; id++) {
        if (seen[id]) {
            if (total[id] < r) low[cnt++] = id;
            total[id] = 0; /* reset this box for the next test */
            seen[id] = 0;
        }
    }
    return cnt;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long r;
        scanf("%d %lld", &n, &r);
        for (int k = 0; k < n; k++) scanf("%d %d", &ids[k], &qty[k]);
        int cnt = restock_list(ids, qty, n, r, low);
        if (cnt == 0) {
            printf("OK\n");
            continue;
        }
        for (int k = 0; k < cnt; k++) {
            if (k > 0) putchar(' ');
            printf("%d", low[k]);
        }
        putchar('\n');
    }
    return 0;
}
