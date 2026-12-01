#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int l, r;
} Shift;

static int by_start(const void *a, const void *b) {
    const Shift *x = (const Shift *)a, *y = (const Shift *)b;
    if (x->l != y->l) return x->l < y->l ? -1 : 1;
    return 0;
}

/* Greedy: sort by start. [0, cur) is already covered. Among the shifts that start at or
   before cur (touching is a smooth handover), take the one that reaches farthest. */
int fewest_cameras(Shift *shifts, int n, int T) {
    qsort(shifts, n, sizeof(Shift), by_start);
    int cur = 0, count = 0, i = 0;
    while (cur < T) {
        int reach = cur;
        while (i < n && shifts[i].l <= cur) {
            if (shifts[i].r > reach) reach = shifts[i].r;
            i++;
        }
        if (reach == cur) return -1;
        cur = reach;
        count++;
    }
    return count;
}

static Shift buf[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, T;
        scanf("%d %d", &n, &T);
        for (int k = 0; k < n; k++) scanf("%d %d", &buf[k].l, &buf[k].r);
        printf("%d\n", fewest_cameras(buf, n, T));
    }
    return 0;
}
