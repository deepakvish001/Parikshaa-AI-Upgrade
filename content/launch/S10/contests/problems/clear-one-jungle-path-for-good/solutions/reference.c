#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int group_[40005], top_[40005], up_[80010], sz_[80010], thick_[80010], heavy_[80010], head_[80010];
static int place_[80010], len_[80010], start_[80010], line_[80010];
static long long prefix_[80010];

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int root_of(int x) {
    while (group_[x] != x) x = group_[x] = group_[group_[x]];
    return x;
}

/* Path i joins u[i], v[i] with thickness w[i]. Return the smallest sum and write the path number. */
long long best_clearing(int n, const int* u, const int* v, const int* w, int* path) {
    static long long order[40005];
    static int join_path[40005], join_small[40005], join_y[40005], join_big[40005], join_x[40005];
    for (int x = 1; x <= n; x++) group_[x] = top_[x] = x, sz_[x] = 1;
    for (int i = 0; i < n - 1; i++) order[i] = (long long)w[i] * 100000 + i;
    qsort(order, n - 1, sizeof(long long), by_key);
    int node = n, got = 0;
    long long original = 0;
    for (int k = 0; k < n - 1; k++) {
        int i = order[k] % 100000;
        int a = root_of(u[i]), b = root_of(v[i]), left = top_[a], right = top_[b];
        node++;
        up_[left] = up_[right] = node;
        sz_[node] = sz_[left] + sz_[right];
        thick_[node] = w[i];
        original += (long long)w[i] * sz_[left] * sz_[right];
        group_[a] = b;
        top_[b] = node;
        int keep = sz_[left] <= sz_[right];
        join_path[got] = i;
        join_small[got] = keep ? left : right;
        join_y[got] = keep ? u[i] : v[i];
        join_big[got] = keep ? right : left;
        join_x[got] = keep ? v[i] : u[i];
        got++;
    }
    for (int x = 1; x < node; x++)
        if (!heavy_[up_[x]] || sz_[x] > sz_[heavy_[up_[x]]]) heavy_[up_[x]] = x;
    for (int x = node; x >= 1; x--) {
        int p = up_[x];
        head_[x] = p && heavy_[p] == x ? head_[p] : x;
        place_[x] = len_[head_[x]]++;
        if (p) prefix_[x] = prefix_[p] + (long long)thick_[p] * (sz_[p] - sz_[x]);
    }
    int used = 0;
    for (int x = node; x >= 1; x--) {
        if (head_[x] == x) {
            start_[x] = used;
            used += len_[x];
        }
        line_[start_[head_[x]] + place_[x]] = x;
    }
    long long saved = -1;
    int chosen = 0;
    for (int k = 0; k < got; k++) {
        int i = join_path[k], small = join_small[k], big = join_big[k];
        long long gain = (long long)w[i] * sz_[small] * sz_[big], below = 0;
        int at = join_y[k], count = 1, z = 0;
        while (1) {
            int t = join_x[k];
            while (1) {
                int h = head_[t];
                if (h <= big && thick_[h] <= z) {
                    int p = up_[h];
                    if (p && p <= big && thick_[p] <= z) {
                        t = p;
                        continue;
                    }
                    t = h;
                } else {
                    int lo = 0, hi = place_[t];
                    while (lo < hi) {
                        int mid = (lo + hi) / 2, c = line_[start_[h] + mid];
                        if (c <= big && thick_[c] <= z) hi = mid;
                        else lo = mid + 1;
                    }
                    t = line_[start_[h] + lo];
                }
                break;
            }
            below += count * ((long long)sz_[t] * z + prefix_[t] - prefix_[big]);
            if (at == small) break;
            int p = up_[at];
            count = sz_[p] - sz_[at];
            z = thick_[p];
            at = p;
        }
        gain -= below;  // viz: best
        if (gain > saved || (gain == saved && i < chosen)) {
            saved = gain;
            chosen = i;
        }
    }
    *path = chosen + 1;
    return original - saved;
}

int main(void) {
    static int u[40005], v[40005], w[40005];
    int n, path;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long sum = best_clearing(n, u, v, w, &path);
    printf("%lld %d\n", sum, path);
    return 0;
}
