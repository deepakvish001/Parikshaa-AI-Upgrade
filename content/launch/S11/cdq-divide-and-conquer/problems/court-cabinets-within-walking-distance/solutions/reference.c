#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, lo, hi, who, sign; } Step;

static int by_value(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

static int up_to(const int* vals, int top, int v) {
    int lo = 0, hi = top;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (vals[mid] <= v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* event i is (e[4i], e[4i+1], e[4i+2], e[4i+3]) = kind, x, y, d. Writes the answers, returns how many. */
int files_nearby(int n, const int* e, int* res) {
    int* vals = (int*)malloc(n * sizeof(int));
    int inserted = 0, asked = 0, top = 0;
    for (int i = 0; i < n; i++) {
        if (e[4 * i] == 1) vals[inserted++] = e[4 * i + 1] - e[4 * i + 2];
        else asked++;
    }
    qsort(vals, inserted, sizeof(int), by_value);
    for (int i = 0; i < inserted; i++)
        if (i == 0 || vals[i] != vals[i - 1]) vals[top++] = vals[i];
    int m = inserted + 2 * asked, at = 0, who = 0;
    Step* st = (Step*)calloc(m, sizeof(Step));
    for (int i = 0; i < n; i++) {
        int u = e[4 * i + 1] + e[4 * i + 2], v = e[4 * i + 1] - e[4 * i + 2], d = e[4 * i + 3];
        if (e[4 * i] == 1) {
            st[at].key = 2 * u;
            st[at++].lo = up_to(vals, top, v);
        } else {
            int a = up_to(vals, top, v - d - 1), b = up_to(vals, top, v + d);
            for (int side = -1; side <= 1; side += 2) {
                st[at].key = 2 * (side < 0 ? u - d - 1 : u + d) + 1;
                st[at].lo = a;
                st[at].hi = b;
                st[at].who = who;
                st[at++].sign = side;
            }
            who++;
        }
    }
    int* tree = (int*)calloc(top + 1, sizeof(int));
    int* order = (int*)malloc(m * sizeof(int));
    int* merged = (int*)malloc(m * sizeof(int));
    int* used = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < asked; i++) res[i] = 0;
    for (int i = 0; i < m; i++) order[i] = i;
    for (int width = 1; width < m; width *= 2) {
        for (int start = 0; start + width < m; start += 2 * width) {
            int mid = start + width, end = start + 2 * width < m ? start + 2 * width : m;
            int i = start, out = start, usedCount = 0;
            for (int q = mid; q < end; q++) {
                int j = order[q];
                while (i < mid && st[order[i]].key < st[j].key) {
                    int t = order[i++];
                    merged[out++] = t;
                    if (st[t].key & 1) continue;
                    used[usedCount++] = st[t].lo;
                    for (int k = st[t].lo; k <= top; k += k & -k) tree[k]++;
                }
                merged[out++] = j;
                if (!(st[j].key & 1)) continue;
                int s = 0;
                for (int k = st[j].hi; k > 0; k &= k - 1) s += tree[k];
                for (int k = st[j].lo; k > 0; k &= k - 1) s -= tree[k];
                res[st[j].who] += st[j].sign * s;
            }
            for (int c = 0; c < usedCount; c++)
                for (int k = used[c]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
            while (i < mid) merged[out++] = order[i++];
            for (int t = start; t < end; t++) order[t] = merged[t];
        }
    }
    free(vals);
    free(st);
    free(tree);
    free(order);
    free(merged);
    free(used);
    return asked;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* e = (int*)calloc(4 * q, sizeof(int));
    int* res = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &e[4 * i], &e[4 * i + 1], &e[4 * i + 2]);
        if (e[4 * i] == 2) scanf("%d", &e[4 * i + 3]);
    }
    int m = files_nearby(q, e, res);
    for (int i = 0; i < m; i++) printf("%d\n", res[i]);
    free(e);
    free(res);
    return 0;
}
