#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parentOf[30005];
static int root(int t) {
    while (parentOf[t] != t) t = parentOf[t] = parentOf[parentOf[t]];
    return t;
}
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
typedef struct {
    int size, count;
    long long keys[15005];
    int code[15005], hut[15005], bit[30005], left[30005], right[30005], value[30005], low[30005], high[30005];
} Side;
static int build(Side* s, int lo, int hi) {
    int differ = s->code[lo] ^ s->code[hi - 1], k = -1, a = 0, b = 0;
    if (differ) {
        k = 31 - __builtin_clz(differ);
        int from = (s->code[lo] >> k | 1) << k, from_at = lo, to_at = hi;
        while (from_at < to_at) {
            int mid = (from_at + to_at) / 2;
            if (s->code[mid] < from) from_at = mid + 1;
            else to_at = mid;
        }
        a = build(s, lo, from_at);
        b = build(s, from_at, hi);
    }
    int v = s->count++;
    s->bit[v] = k;
    s->left[v] = a;
    s->right[v] = b;
    s->value[v] = s->code[lo];
    s->low[v] = lo;
    s->high[v] = hi;
    return v;
}
static void prepare(Side* s, int m, const int* codes, int base) {
    s->size = m;
    s->count = 0;
    for (int i = 0; i < m; i++) s->keys[i] = (long long)codes[i] * 100000 + base + i;
    qsort(s->keys, m, sizeof(long long), by_key);
    for (int i = 0; i < m; i++) {
        s->code[i] = (int)(s->keys[i] / 100000);
        s->hut[i] = (int)(s->keys[i] % 100000);
    }
    build(s, 0, m);
}
/* Return the smallest total cost of valley to ridge cables that connect all huts. */
long long xor_cable(int p, int q, const int* x, const int* y) {
    static Side sides[2];
    static int comp[30005], best[30005], mate[30005], mark[30005], first[30005], second[30005];
    prepare(&sides[0], p, x, 0);
    prepare(&sides[1], q, y, p);
    int n = p + q, groups = n;
    for (int t = 0; t < n; t++) parentOf[t] = t;
    long long total = 0;
    while (groups > 1) {
        for (int t = 0; t < n; t++) {
            comp[t] = root(t);
            mate[t] = -1;
        }
        for (int side = 0; side < 2; side++) {
            Side* other = &sides[1 - side];
            Side* own = &sides[side];
            for (int v = 0; v < other->count; v++) {
                second[v] = -1;
                if (other->bit[v] < 0) {
                    first[v] = other->hut[other->low[v]];
                    for (int k = other->low[v]; k < other->high[v] && second[v] < 0; k++)
                        if (comp[other->hut[k]] != comp[first[v]]) second[v] = other->hut[k];
                    mark[v] = second[v] < 0 ? comp[first[v]] : -1;
                } else
                    mark[v] = mark[other->left[v]] == mark[other->right[v]] ? mark[other->left[v]] : -1;
            }
            int top = other->count - 1;
            for (int i = 0; i < own->size; i++) {
                int code = own->code[i], g = comp[own->hut[i]], v = top;
                if (mark[top] == g) continue;
                while (other->bit[v] >= 0) {
                    int near = other->left[v], far = other->right[v];
                    if (code >> other->bit[v] & 1) {
                        near = other->right[v];
                        far = other->left[v];
                    }
                    v = mark[near] == g ? far : near;
                }
                int cost = code ^ other->value[v];
                if (mate[g] < 0 || cost < best[g]) {
                    best[g] = cost;
                    mate[g] = comp[first[v]] != g ? first[v] : second[v];
                }
            }
        }
        for (int g = 0; g < n; g++)
            if (mate[g] >= 0) {
                int a = root(g), b = root(mate[g]);
                if (a != b) {
                    parentOf[a] = b;
                    total += best[g];
                    groups--;
                }
            }
    }
    return total;
}

int main(void) {
    static int x[15005], y[15005];
    int p, q;
    if (scanf("%d %d", &p, &q) != 2) return 0;
    for (int i = 0; i < p; i++) scanf("%d", &x[i]);
    for (int j = 0; j < q; j++) scanf("%d", &y[j]);
    printf("%lld\n", xor_cable(p, q, x, y));
    return 0;
}
