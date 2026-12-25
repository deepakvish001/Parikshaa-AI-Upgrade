#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
   in one common order; place[i] is the place of the prefix that ends at bead i. */
typedef struct {
    int states;
    int (*nxt)[28];
    int *len, *link, *weight, *start, *place;
} Sam;

static Sam build_sam(const char* s, int n) {
    Sam a;
    int last = 0;
    a.states = 1;
    a.nxt = calloc(2 * n + 2, sizeof(*a.nxt));
    a.len = calloc(2 * n + 2, sizeof(int));
    a.link = calloc(2 * n + 2, sizeof(int));
    a.weight = calloc(2 * n + 2, sizeof(int));
    a.start = calloc(2 * n + 2, sizeof(int));
    a.place = calloc(n + 1, sizeof(int));
    a.link[0] = -1;
    int *ends = calloc(n + 1, sizeof(int)), *from = calloc(n + 2, sizeof(int));
    int *order = calloc(2 * n + 2, sizeof(int)), *unused = calloc(2 * n + 2, sizeof(int));
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = a.states++, p = last;
        a.len[cur] = i + 1;
        while (p >= 0 && !a.nxt[p][c]) {
            a.nxt[p][c] = cur;
            p = a.link[p];
        }
        if (p >= 0) {
            int q = a.nxt[p][c];
            if (a.len[q] == a.len[p] + 1) {
                a.link[cur] = q;
            } else {
                int clone = a.states++;
                a.len[clone] = a.len[p] + 1;
                a.link[clone] = a.link[q];
                memcpy(a.nxt[clone], a.nxt[q], sizeof(a.nxt[q]));
                while (p >= 0 && a.nxt[p][c] == q) {
                    a.nxt[p][c] = clone;
                    p = a.link[p];
                }
                a.link[q] = a.link[cur] = clone;
            }
        }
        ends[i] = cur;
        last = cur;
    }
    for (int v = 0; v < a.states; v++) from[a.len[v] + 1]++;
    for (int i = 1; i <= n + 1; i++) from[i] += from[i - 1];
    for (int v = 0; v < a.states; v++) order[from[a.len[v]]++] = v;
    for (int i = 0; i < n; i++) a.weight[ends[i]] = unused[ends[i]] = 1;
    for (int i = a.states - 1; i > 0; i--) a.weight[a.link[order[i]]] += a.weight[order[i]];
    for (int i = 1; i < a.states; i++) {
        int v = order[i], up = a.link[v];
        a.start[v] = unused[up];
        unused[up] += a.weight[v];
        unused[v] += a.start[v];
    }
    for (int i = 0; i < n; i++) a.place[i] = a.start[ends[i]];
    free(ends), free(from), free(order), free(unused);
    return a;
}

static void free_sam(Sam* a) {
    free(a->nxt), free(a->len), free(a->link), free(a->weight), free(a->start), free(a->place);
}

/* gap[p]: length of the common ending of the prefixes at positions p - 1 and p. */
static int* gaps(const Sam* a, int n) {
    int* gap = calloc(n, sizeof(int));
    for (int v = 1; v < a->states; v++)
        if (a->start[v] != a->start[a->link[v]]) gap[a->start[v]] = a->len[a->link[v]];
    return gap;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int smaller(int a, int b) {
    return a < b ? a : b;
}

typedef struct {
    int lo, hi, cut;
} Job;

/* Return the largest |X| + |Y|. */
int longest_rod(const char* s, const char* t, int g) {
    int n = strlen(s), m = strlen(t), total = n + m + 2, size = 0, high = 0, best = 0;
    char *text = malloc(total + 1), *turned = malloc(total + 1);
    sprintf(turned, "%s{%s|", s, t);
    for (int i = 0; i < total / 2; i++) {
        char keep = turned[i];
        turned[i] = turned[total - 1 - i];
        turned[total - 1 - i] = keep;
    }
    sprintf(text, "|%s{%s", s, t);
    Sam one = build_sam(text, total), two = build_sam(turned, total);
    int* gap = gaps(&one, total);
    char* first = calloc(total, 1);           /* does this position of the second order belong to s? */
    int* at = malloc(total * sizeof(int));    /* the second position of the point at each first position */
    memset(at, -1, total * sizeof(int));
    for (int i = 0; i <= n; i++) first[at[one.place[i]] = two.place[total - 1 - i]] = 1;
    for (int j = 0; j <= m - g; j++) at[one.place[n + 1 + j]] = two.place[m - g - j];
    int *points = malloc(total * sizeof(int)), *depth = malloc(total * sizeof(int));
    for (int p = 0, low = total; p < total; p++) { /* depth[p]: common ending of points p - 1 and p */
        low = smaller(low, gap[p]);
        if (at[p] < 0) continue;
        points[size] = at[p];
        depth[size++] = low;
        low = total;
    }
    int* table[18] = {gaps(&two, total)}; /* range minimum over the second order */
    for (int k = 1; 1 << k <= total; k++) {
        int w = 1 << (k - 1), wide = total - 2 * w + 1;
        table[k] = malloc(wide * sizeof(int));
        for (int i = 0; i < wide; i++) table[k][i] = smaller(table[k - 1][i], table[k - 1][i + w]);
    }
    int *left = calloc(size, sizeof(int)), *right = calloc(size, sizeof(int)), *stack = calloc(size, sizeof(int));
    for (int p = 1; p < size; p++) { /* tree of the cuts, the smallest depth on top */
        while (high && depth[stack[high - 1]] > depth[p]) left[p] = stack[--high];
        if (high) right[stack[high - 1]] = p;
        stack[high++] = p;
    }
    int *before = malloc(total * sizeof(int)), *after = malloc(total * sizeof(int));
    int *common = calloc(total, sizeof(int)), *list = malloc(total * sizeof(int));
    Job* jobs = malloc(total * sizeof(Job));
    int waiting = 1;
    jobs[0].lo = 0, jobs[0].hi = size, jobs[0].cut = stack[0];
    while (waiting) {
        Job job = jobs[--waiting];
        int lo = job.lo, hi = job.hi, p = job.cut, last = -1;
        memcpy(list, points + lo, (hi - lo) * sizeof(int));
        qsort(list, hi - lo, sizeof(int), by_value);
        for (int i = 0; i < hi - lo; i++) {
            int b = list[i];
            before[b] = last;
            if (last >= 0) {
                after[last] = b;
                int k = 31 - __builtin_clz(b - last);
                common[b] = smaller(table[k][last + 1], table[k][b + 1 - (1 << k)]);
            }
            last = b;
        }
        after[last] = -1;
        while (p) {
            int small = p - lo <= hi - p, d = depth[p];
            int x = small ? lo : p, y = small ? p : hi;
            int inner = small ? left[p] : right[p], outer = small ? right[p] : left[p];
            if (small) lo = p;
            else hi = p;
            for (int i = x; i < y; i++) {
                int r = points[i], a = before[r], b = after[r];
                if (a >= 0) {
                    after[a] = b;
                    if (first[a] != first[r] && d + common[r] > best) best = d + common[r];
                }
                if (b >= 0) {
                    before[b] = a;
                    if (first[b] != first[r] && d + common[b] > best) best = d + common[b];
                    common[b] = smaller(common[b], common[r]);
                }
            }
            if (inner) {
                Job next = {x, y, inner};
                jobs[waiting++] = next;
            }
            p = outer;
        }
    }
    for (int k = 0; 1 << k <= total; k++) free(table[k]);
    free(text), free(turned), free(gap), free(first), free(at), free(points), free(depth);
    free(left), free(right), free(stack), free(before), free(after), free(common), free(list), free(jobs);
    free_sam(&one);
    free_sam(&two);
    return best;
}

int main(void) {
    static char s[50005], t[50005];
    int g;
    if (scanf("%50004s %50004s %d", s, t, &g) != 3) return 0;
    printf("%d\n", longest_rod(s, t, g));
    return 0;
}
