#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int l, r;
} Period;

static int by_start(const void* a, const void* b) {
    const Period* x = (const Period*)a;
    const Period* y = (const Period*)b;
    if (x->l != y->l) return (x->l > y->l) - (x->l < y->l);
    return (x->r > y->r) - (x->r < y->r);
}

/* busy: every busy period of every teacher. Writes the free windows of [day_start, day_end)
   into res (flat) and returns how many there are. */
int free_windows(int day_start, int day_end, Period* busy, int n, int* res) {
    qsort(busy, n, sizeof(Period), by_start);
    int cur = day_start, k = 0;
    for (int i = 0; i < n; i++) {
        if (busy[i].l > cur && cur < day_end) {
            res[2 * k] = cur;
            res[2 * k + 1] = busy[i].l < day_end ? busy[i].l : day_end;
            k++;
        }
        if (busy[i].r > cur) cur = busy[i].r;
    }
    if (cur < day_end) {
        res[2 * k] = cur;
        res[2 * k + 1] = day_end;
        k++;
    }
    return k;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    Period* busy = (Period*)malloc(sizeof(Period) * 40001);
    int* res = (int*)malloc(sizeof(int) * 80004);
    while (t--) {
        int k, day_start, day_end, n = 0;
        scanf("%d %d %d", &k, &day_start, &day_end);
        for (int i = 0; i < k; i++) {
            int c;
            scanf("%d", &c);
            for (int j = 0; j < c; j++, n++) scanf("%d %d", &busy[n].l, &busy[n].r);
        }
        int cnt = free_windows(day_start, day_end, busy, n, res);
        printf("%d\n", cnt);
        for (int i = 0; i < cnt; i++) printf("%d %d\n", res[2 * i], res[2 * i + 1]);
    }
    free(busy);
    free(res);
    return 0;
}
