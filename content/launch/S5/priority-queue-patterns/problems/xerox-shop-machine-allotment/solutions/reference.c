#include <stdio.h>
#include <stdlib.h>

/* Two hand-written min-heaps: free machine numbers, and busy machines as (free minute, number). */
static int *fr;
static int fr_size;
static long long *bt;
static int *bid;
static int b_size;

static void fr_push(int v) {
    int i = fr_size++;
    fr[i] = v;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (fr[p] <= fr[i]) break;
        int tmp = fr[p]; fr[p] = fr[i]; fr[i] = tmp;
        i = p;
    }
}

static int fr_pop(void) {
    int top = fr[0];
    fr[0] = fr[--fr_size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < fr_size && fr[l] < fr[b]) b = l;
        if (r < fr_size && fr[r] < fr[b]) b = r;
        if (b == i) break;
        int tmp = fr[b]; fr[b] = fr[i]; fr[i] = tmp;
        i = b;
    }
    return top;
}

static int b_less(int x, int y) {
    if (bt[x] != bt[y]) return bt[x] < bt[y];
    return bid[x] < bid[y];
}

static void b_swap(int x, int y) {
    long long t1 = bt[x]; bt[x] = bt[y]; bt[y] = t1;
    int t2 = bid[x]; bid[x] = bid[y]; bid[y] = t2;
}

static void b_push(long long t, int id) {
    int i = b_size++;
    bt[i] = t;
    bid[i] = id;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!b_less(i, p)) break;
        b_swap(i, p);
        i = p;
    }
}

static void b_pop(void) {
    b_size--;
    bt[0] = bt[b_size];
    bid[0] = bid[b_size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < b_size && b_less(l, b)) b = l;
        if (r < b_size && b_less(r, b)) b = r;
        if (b == i) break;
        b_swap(i, b);
        i = b;
    }
}

static long long *g_arrive;

static int cmp_job(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    if (g_arrive[x] != g_arrive[y]) return g_arrive[x] < g_arrive[y] ? -1 : 1;
    return x - y;
}

/* Jobs go in order of arrival minute, and on a tie in order of job number. */
void run_shop(int m, long long *arrive, const long long *dur, int n, long long *total_wait, long long *last_end, int *busiest) {
    int *order = malloc(sizeof(int) * n);
    int *jobs_done = calloc(m + 1, sizeof(int));
    for (int j = 0; j < n; j++) order[j] = j;
    g_arrive = arrive;
    qsort(order, n, sizeof(int), cmp_job);
    fr_size = 0;
    b_size = 0;
    for (int id = 1; id <= m; id++) fr_push(id);
    *total_wait = 0;
    *last_end = 0;
    for (int k = 0; k < n; k++) {
        int job = order[k];
        long long s = arrive[job], d = dur[job], start;
        int mid;
        while (b_size > 0 && bt[0] <= s) {
            fr_push(bid[0]);
            b_pop();
        }
        if (fr_size > 0) {
            mid = fr_pop();
            start = s;
        } else {
            mid = bid[0];
            start = bt[0];
            b_pop();
        }
        *total_wait += start - s;
        b_push(start + d, mid);
        jobs_done[mid]++;
        if (start + d > *last_end) *last_end = start + d;
    }
    *busiest = 1;
    for (int id = 2; id <= m; id++)
        if (jobs_done[id] > jobs_done[*busiest]) *busiest = id;
    free(order);
    free(jobs_done);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    fr = malloc(sizeof(int) * 100005);
    bt = malloc(sizeof(long long) * 100005);
    bid = malloc(sizeof(int) * 100005);
    long long *arrive = malloc(sizeof(long long) * 100005);
    long long *dur = malloc(sizeof(long long) * 100005);
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        for (int j = 0; j < n; j++) scanf("%lld %lld", &arrive[j], &dur[j]);
        long long w, e;
        int b;
        run_shop(m, arrive, dur, n, &w, &e, &b);
        printf("%lld %lld %d\n", w, e, b);
    }
    return 0;
}
