#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int x, y;
    long long w;
} Trip;

typedef struct {
    long long flow, fee;
} Part;

static int by_flow(const void* p, const void* q) {
    long long x = ((const Part*)p)->flow, y = ((const Part*)q)->flow;
    return (x > y) - (x < y);
}

static Trip* made;
static int made_count, *waits;

static void send_sets(int x, int y, long long w) {
    if (w == 0) return;
    Trip t = {x, y, w};
    if (w < 0) {
        t.x = y;
        t.y = x;
        t.w = -w;
    }
    made[made_count++] = t;
    waits[t.y]++;
}

/* a and b are 1-based; road j joins u[j] and v[j] for c[j]. Writes the trips in order, returns how many. */
int cheapest_trips(int n, const int* a, const int* b, const int* u, const int* v, const int* c, Trip* trips) {
    int* deg = (int*)calloc(n + 2, sizeof(int));
    int* first = (int*)calloc(n + 2, sizeof(int));
    int* at = (int*)calloc(n + 2, sizeof(int));
    int* adj = (int*)malloc(2 * n * sizeof(int));
    int* line = (int*)malloc((n + 1) * sizeof(int));
    int* ring = (int*)malloc((n + 1) * sizeof(int));
    long long* extra = (long long*)calloc(n + 1, sizeof(long long));
    long long* flow = (long long*)malloc((n + 1) * sizeof(long long));
    Part* part = (Part*)malloc((n + 1) * sizeof(Part));
    made = (Trip*)malloc((n + 1) * sizeof(Trip));
    waits = (int*)calloc(n + 1, sizeof(int));
    made_count = 0;
    for (int j = 0; j < n; j++) deg[u[j]]++, deg[v[j]]++;
    for (int i = 1; i <= n; i++) first[i + 1] = first[i] + deg[i];
    for (int i = 1; i <= n; i++) at[i] = first[i];
    for (int j = 0; j < n; j++) adj[at[u[j]]++] = j, adj[at[v[j]]++] = j;
    int size = 0;
    for (int i = 1; i <= n; i++) {
        extra[i] = a[i] - b[i];
        if (deg[i] == 1) line[size++] = i;
    }
    for (int i = 0; i < size; i++) {
        int x = line[i];
        deg[x] = 0;
        for (int k = first[x]; k < first[x + 1]; k++) {
            int y = u[adj[k]] + v[adj[k]] - x;
            if (!deg[y]) continue;
            send_sets(x, y, extra[x]);
            extra[y] += extra[x];
            if (--deg[y] == 1) line[size++] = y;
        }
    }
    int start = 1, len = 0, before = -1;
    while (!deg[start]) start++;
    int x = start;
    long long total = 0;
    do {
        int road = -1;
        for (int k = first[x]; k < first[x + 1] && road < 0; k++) {
            int y = u[adj[k]] + v[adj[k]] - x;
            if (deg[y] && adj[k] != before) road = adj[k];
        }
        total += extra[x];
        ring[len] = x;
        flow[len] = total;
        part[len].flow = total;
        part[len++].fee = c[road];
        before = road;
        x = u[road] + v[road] - x;
    } while (x != start);
    qsort(part, len, sizeof(Part), by_flow);
    long long shift = 0, most = 0, sum = 0;
    for (int i = 0; i < len; i++) {
        sum = (i && part[i].flow == part[i - 1].flow ? sum : 0) + part[i].fee;
        if (sum > most) {
            most = sum;
            shift = part[i].flow;
        }
    }
    for (int i = 0; i < len; i++) send_sets(ring[i], ring[(i + 1) % len], flow[i] - shift);
    /* group the trips by sender, then send in topological order */
    memset(first, 0, (n + 2) * sizeof(int));
    for (int i = 0; i < made_count; i++) first[made[i].x + 1]++;
    for (int i = 1; i <= n + 1; i++) first[i] += first[i - 1];
    for (int i = 1; i <= n; i++) at[i] = first[i];
    for (int i = 0; i < made_count; i++) adj[at[made[i].x]++] = i;
    int k = 0;
    size = 0;
    for (int i = 1; i <= n; i++)
        if (!waits[i]) line[size++] = i;
    for (int i = 0; i < size; i++)
        for (int j = first[line[i]]; j < first[line[i] + 1]; j++) {
            trips[k++] = made[adj[j]];
            if (--waits[made[adj[j]].y] == 0) line[size++] = made[adj[j]].y;
        }
    free(deg); free(first); free(at); free(adj); free(line); free(ring);
    free(extra); free(flow); free(part); free(made); free(waits);
    return k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* b = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* c = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < n; i++) scanf("%d %d %d", &u[i], &v[i], &c[i]);
    Trip* trips = (Trip*)malloc((n + 1) * sizeof(Trip));
    int k = cheapest_trips(n, a, b, u, v, c, trips);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d %d %lld\n", trips[i].x, trips[i].y, trips[i].w);
    free(a); free(b); free(u); free(v); free(c); free(trips);
    return 0;
}
