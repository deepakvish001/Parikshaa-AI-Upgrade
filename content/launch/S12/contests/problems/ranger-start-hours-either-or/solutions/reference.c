#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A half of a note says: ranger `who` starts at `hour` or later (later = 1) or at `hour` or earlier (later = 0). */
typedef struct {
    int who, later, hour;
} Half;

static int compare_long(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int possible(long long limit, int count, const long long* cuts, const int* head, const int* nxt, const int* to) {
    int size = 2 * count, clock = 0, parts = 0, sp = 0, wp = 0, good = 1;
    int* memory = (int*)calloc(7 * size + 1, sizeof(int));
    int *seen = memory, *low = seen + size, *part = low + size, *edge = part + size, *stack = edge + size, *work = stack + size, *extra = work + size;
    for (int k = 0; k < count; k++) if (cuts[k] % 10000000LL > limit) extra[2 * k] = 1;
    for (int root = 0; root < size; root++) {
        if (seen[root]) continue;
        seen[root] = low[root] = ++clock;
        edge[root] = head[root];
        stack[sp++] = root;
        work[wp++] = root;
        while (wp > 0) {
            int node = work[wp - 1], go = -1;
            if (extra[node]) { extra[node] = 0; go = node + 1; }
            else if (edge[node] >= 0) { go = to[edge[node]]; edge[node] = nxt[edge[node]]; }
            if (go >= 0) {
                if (!seen[go]) {
                    seen[go] = low[go] = ++clock;
                    edge[go] = head[go];
                    stack[sp++] = go;
                    work[wp++] = go;
                } else if (!part[go] && seen[go] < low[node]) low[node] = seen[go];
                continue;
            }
            wp--;
            if (wp > 0 && low[node] < low[work[wp - 1]]) low[work[wp - 1]] = low[node];
            if (low[node] == seen[node]) {
                parts++;
                while (1) {
                    int x = stack[--sp];
                    part[x] = parts;
                    if (x == node) break;
                }
            }
        }
    }
    for (int k = 0; k < size; k += 2) if (part[k] == part[k + 1]) good = 0;
    free(memory);
    return good;
}

static int find_cut(const long long* cuts, int count, int who, int hour) {
    long long key = who * 10000000LL + hour;
    return (int)((const long long*)bsearch(&key, cuts, count, sizeof(long long), compare_long) - cuts);
}

static void add_edge(int* head, int* nxt, int* to, int* edges, int u, int v) {
    to[*edges] = v;
    nxt[*edges] = head[u];
    head[u] = (*edges)++;
}

/* notes[2 * i] and notes[2 * i + 1] are the two halves of note i. */
int latest_start(int n, int m, const Half* notes) {
    long long* cuts = (long long*)malloc((2 * m + 1) * sizeof(long long));
    int count = 0, size = 0;
    for (int i = 0; i < 2 * m; i++) {
        int c = notes[i].later ? notes[i].hour : notes[i].hour + 1;
        if (c > 0) cuts[count++] = notes[i].who * 10000000LL + c;
    }
    qsort(cuts, count, sizeof(long long), compare_long);
    for (int i = 0; i < count; i++) if (size == 0 || cuts[size - 1] != cuts[i]) cuts[size++] = cuts[i];
    int* head = (int*)malloc((2 * size + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 2 * size + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 2 * size + 1) * sizeof(int));
    int edges = 0;
    for (int i = 0; i < 2 * size; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        Half x = notes[2 * i], y = notes[2 * i + 1];
        if ((x.later && x.hour == 0) || (y.later && y.hour == 0)) continue;
        int u = x.later ? 2 * find_cut(cuts, size, x.who, x.hour) : 2 * find_cut(cuts, size, x.who, x.hour + 1) + 1;
        int v = y.later ? 2 * find_cut(cuts, size, y.who, y.hour) : 2 * find_cut(cuts, size, y.who, y.hour + 1) + 1;
        add_edge(head, nxt, to, &edges, u ^ 1, v);
        add_edge(head, nxt, to, &edges, v ^ 1, u);
    }
    for (int k = 0; k + 1 < size; k++)
        if (cuts[k] / 10000000LL == cuts[k + 1] / 10000000LL) {
            add_edge(head, nxt, to, &edges, 2 * k + 2, 2 * k);
            add_edge(head, nxt, to, &edges, 2 * k + 1, 2 * k + 3);
        }
    long long* limits = (long long*)calloc(size + 1, sizeof(long long));
    for (int k = 0; k < size; k++) limits[k + 1] = cuts[k] % 10000000LL;
    qsort(limits, size + 1, sizeof(long long), compare_long);
    int answer = -1;
    if (possible(limits[size], size, cuts, head, nxt, to)) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (possible(limits[mid], size, cuts, head, nxt, to)) high = mid;
            else low = mid + 1;
        }
        answer = (int)limits[low];
    }
    free(cuts);
    free(limits);
    free(head);
    free(nxt);
    free(to);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    Half* notes = (Half*)malloc((2 * m + 1) * sizeof(Half));
    for (int i = 0; i < 2 * m; i++) {
        char sign[4];
        scanf("%d %3s %d", &notes[i].who, sign, &notes[i].hour);
        notes[i].later = sign[0] == '>';
    }
    printf("%d\n", latest_start(n, m, notes));
    free(notes);
    return 0;
}
