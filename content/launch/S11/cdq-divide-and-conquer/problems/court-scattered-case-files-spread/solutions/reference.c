#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A gap between two neighbouring files of a case (ask = -1), or a question about places x..y. */
typedef struct { int x, y, w, ask; } Event;
static Event* events;
static long long* answers;
static int *tree, *room, *start, *used;
static int made, tree_size;

static void add_gap(int u, int v, int sign) {
    Event e = {u, v, sign * (v - u), -1};
    events[made++] = e;
}

static int by_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return x < y ? -1 : x > y;
}

/* ids: the events lo..hi-1, ordered by left end (larger first, gaps before questions). */
static void solve(int lo, int hi, const int* ids) {
    if (hi - lo < 2) return;
    int mid = (lo + hi) / 2;
    int* part = (int*)malloc((hi - lo) * sizeof(int));
    int a = 0, b = mid - lo;
    for (int k = 0; k < hi - lo; k++) {
        int i = ids[k];
        Event e = events[i];
        if (i < mid) {
            part[a++] = i;
            if (e.ask < 0)
                for (int x = e.y; x < tree_size; x += x & -x) tree[x] += e.w;
        } else {
            part[b++] = i;
            if (e.ask >= 0) {
                long long total = 0;
                for (int r = e.y; r; r &= r - 1) total += tree[r];
                answers[e.ask] += total;
            }
        }
    }
    for (int k = 0; k < mid - lo; k++)
        if (events[part[k]].ask < 0)
            for (int x = events[part[k]].y; x < tree_size; x += x & -x) tree[x] = 0;
    solve(lo, mid, part);
    solve(mid, hi, part + mid - lo);
    free(part);
}

/* Index of the first place >= x in the sorted block of one case. */
static int where_is(int id, int x) {
    int lo = start[id], hi = start[id] + used[id];
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (room[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* entries[i] = {1, p, c} or {2, l, r}. Writes one total for each question into out and returns how many. */
int spread_totals(int n, const int* cases, int q, int (*entries)[3], long long* out) {
    int* ids = (int*)malloc((n + q) * sizeof(int));
    int* sorted = (int*)malloc((n + q) * sizeof(int));
    int total = n, asked = 0;
    memcpy(ids, cases, n * sizeof(int));
    for (int i = 0; i < q; i++) {
        if (entries[i][0] == 1) ids[total++] = entries[i][2];
        else out[asked++] = 0;
    }
    memcpy(sorted, ids, total * sizeof(int));
    qsort(sorted, total, sizeof(int), by_int);
    int kinds = 0;
    for (int i = 0; i < total; i++)
        if (!kinds || sorted[kinds - 1] != sorted[i]) sorted[kinds++] = sorted[i];
    int* number = (int*)malloc(total * sizeof(int));
    start = (int*)calloc(total + 1, sizeof(int));
    used = (int*)calloc(total, sizeof(int));
    for (int i = 0; i < total; i++) {
        int* at = (int*)bsearch(&ids[i], sorted, kinds, sizeof(int), by_int);
        number[i] = (int)(at - sorted);
        start[number[i] + 1]++;
    }
    for (int i = 0; i < total; i++) start[i + 1] += start[i];
    room = (int*)malloc((total + 1) * sizeof(int));
    int* now = (int*)malloc((n + 1) * sizeof(int));
    events = (Event*)malloc((n + 7 * q + 1) * sizeof(Event));
    answers = out;
    made = 0;
    for (int p = 1; p <= n; p++) {
        int id = now[p] = number[p - 1];
        if (used[id]) add_gap(room[start[id] + used[id] - 1], p, 1);
        room[start[id] + used[id]++] = p;
    }
    int next = n, ask = 0;
    for (int k = 0; k < q; k++) {
        int x = entries[k][1], y = entries[k][2];
        if (entries[k][0] == 2) {
            Event e = {x, y, 0, ask++};
            events[made++] = e;
            continue;
        }
        int to = number[next++], from = now[x];
        if (to == from) continue;
        int i = where_is(from, x), end = start[from] + used[from];
        int u = i > start[from] ? room[i - 1] : 0, v = i + 1 < end ? room[i + 1] : 0;
        if (u) add_gap(u, x, -1);
        if (v) add_gap(x, v, -1);
        if (u && v) add_gap(u, v, 1);
        memmove(room + i, room + i + 1, (end - i - 1) * sizeof(int));
        used[from]--;
        i = where_is(to, x);
        end = start[to] + used[to];
        u = i > start[to] ? room[i - 1] : 0;
        v = i < end ? room[i] : 0;
        if (u && v) add_gap(u, v, -1);
        if (u) add_gap(u, x, 1);
        if (v) add_gap(x, v, 1);
        memmove(room + i + 1, room + i, (end - i) * sizeof(int));
        room[i] = x;
        used[to]++;
        now[x] = to;
    }
    tree_size = n + 1;
    tree = (int*)calloc(n + 1, sizeof(int));
    int* count = (int*)calloc(2 * n + 3, sizeof(int));
    int* order = (int*)malloc((made + 1) * sizeof(int));
    for (int i = 0; i < made; i++) count[2 * (n - events[i].x) + (events[i].ask < 0 ? 0 : 1) + 1]++;
    for (int i = 1; i < 2 * n + 3; i++) count[i] += count[i - 1];
    for (int i = 0; i < made; i++) order[count[2 * (n - events[i].x) + (events[i].ask < 0 ? 0 : 1)]++] = i;
    solve(0, made, order);
    free(count); free(order);
    free(ids); free(sorted); free(number); free(start); free(used); free(room); free(now);
    free(events); free(tree);
    return asked;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* cases = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cases[i]);
    int (*entries)[3] = malloc(q * sizeof(*entries));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &entries[i][0], &entries[i][1], &entries[i][2]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = spread_totals(n, cases, q, entries, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    free(cases); free(entries); free(out);
    return 0;
}
