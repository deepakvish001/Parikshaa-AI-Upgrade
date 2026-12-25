#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

struct node { int left, right, count; unsigned long long mix; };

/* checks holds q groups l1 r1 l2 r2. Writes q pairs (shade, difference) into out. */
void first_mismatch(int n, int q, const int* shade, const int* checks, int* out) {
    int* codes = malloc(n * sizeof(int));
    memcpy(codes, shade, n * sizeof(int));
    qsort(codes, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || codes[i] != codes[i - 1]) codes[m++] = codes[i];
    unsigned long long* weight = malloc(m * sizeof(unsigned long long));
    unsigned long long seed = 987654321ULL;
    for (int i = 0; i < m; i++) {
        seed += 0x9E3779B97F4A7C15ULL;
        unsigned long long z = seed;
        z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
        z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
        weight[i] = z ^ (z >> 31);
    }
    struct node* t = calloc((size_t)n * 18 + 2, sizeof(struct node));
    int* roots = calloc(n + 1, sizeof(int));
    int used = 1, top = m - 1;
    for (int i = 0; i < n; i++) {
        int at = (int*)bsearch(&shade[i], codes, m, sizeof(int), by_value) - codes;
        int old = roots[i], lo = 0, hi = top;
        roots[i + 1] = used;
        while (1) {
            int now = used++;
            t[now] = t[old];
            t[now].count++;
            t[now].mix += weight[at];
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (at <= mid) {
                old = t[now].left;
                t[now].left = used;
                hi = mid;
            } else {
                old = t[now].right;
                t[now].right = used;
                lo = mid + 1;
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int a = roots[checks[4 * i] - 1], b = roots[checks[4 * i + 1]];
        int c = roots[checks[4 * i + 2] - 1], d = roots[checks[4 * i + 3]];
        if (t[b].mix - t[a].mix == t[d].mix - t[c].mix) {
            out[2 * i] = out[2 * i + 1] = 0;
            continue;
        }
        int lo = 0, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (t[t[b].left].mix - t[t[a].left].mix != t[t[d].left].mix - t[t[c].left].mix) {
                a = t[a].left, b = t[b].left, c = t[c].left, d = t[d].left, hi = mid;
            } else {
                a = t[a].right, b = t[b].right, c = t[c].right, d = t[d].right, lo = mid + 1;
            }
        }
        out[2 * i] = codes[lo];
        out[2 * i + 1] = t[b].count - t[a].count - t[d].count + t[c].count;
    }
    free(codes);
    free(weight);
    free(t);
    free(roots);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* shade = malloc(n * sizeof(int));
    int* checks = malloc(4 * q * sizeof(int));
    int* out = calloc(2 * q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &shade[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &checks[i]);
    first_mismatch(n, q, shade, checks, out);
    for (int i = 0; i < q; i++) printf("%d %d\n", out[2 * i], out[2 * i + 1]);
    return 0;
}
