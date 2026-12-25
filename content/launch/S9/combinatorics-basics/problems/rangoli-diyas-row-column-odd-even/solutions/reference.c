#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static int find_root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* rows[i], cols[i] are the 1-based cell of holder i. Write the count after holder i into out[i]. */
void ways_after_each(int h, int w, int k, const int* a, const int* b, const int* rows, const int* cols, long long* out) {
    int n = h + w;
    int* odd = (int*)malloc(n * sizeof(int));
    int* parent = (int*)malloc(n * sizeof(int));
    int* sz = (int*)malloc(n * sizeof(int));
    int bad = 0;
    for (int i = 0; i < n; i++) {
        odd[i] = i < h ? a[i] : b[i - h];
        bad += odd[i];
        parent[i] = i;
        sz[i] = 1;
    }
    long long power = 1;
    for (int i = 0; i < k; i++) {
        int x = find_root(parent, rows[i] - 1);
        int y = find_root(parent, h + cols[i] - 1);
        if (x == y) {
            power = power * 2 % MOD;
        } else {
            if (sz[x] < sz[y]) {
                int t = x;
                x = y;
                y = t;
            }
            bad -= odd[x] + odd[y];
            parent[y] = x;
            sz[x] += sz[y];
            odd[x] ^= odd[y];
            bad += odd[x];
        }
        out[i] = bad ? 0 : power;
    }
    free(odd);
    free(parent);
    free(sz);
}

int main(void) {
    int h, w, k;
    if (scanf("%d %d %d", &h, &w, &k) != 3) return 0;
    int* a = (int*)malloc(h * sizeof(int));
    int* b = (int*)malloc(w * sizeof(int));
    int* rows = (int*)malloc(k * sizeof(int));
    int* cols = (int*)malloc(k * sizeof(int));
    long long* out = (long long*)malloc(k * sizeof(long long));
    for (int i = 0; i < h; i++) scanf("%d", &a[i]);
    for (int i = 0; i < w; i++) scanf("%d", &b[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &rows[i], &cols[i]);
    ways_after_each(h, w, k, a, b, rows, cols, out);
    for (int i = 0; i < k; i++) printf("%lld%c", out[i], i + 1 < k ? ' ' : '\n');
    free(a);
    free(b);
    free(rows);
    free(cols);
    free(out);
    return 0;
}
