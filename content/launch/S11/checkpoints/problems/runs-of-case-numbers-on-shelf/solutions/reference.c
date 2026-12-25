#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int left_[8000000], right_[8000000], sum_[8000000];
static int used_ = 1;

static int add_at(int node, int lo, int hi, int pos, int delta) {
    int copy = used_++;
    left_[copy] = left_[node];
    right_[copy] = right_[node];
    sum_[copy] = sum_[node] + delta;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) left_[copy] = add_at(left_[node], lo, mid, pos, delta);
        else right_[copy] = add_at(right_[node], mid + 1, hi, pos, delta);
    }
    return copy;
}

/* a[i] is the case number of box i + 1; question j is (x[j], y[j]). Writes the answers into out. */
void count_runs(int n, const int* a, int q, const int* x, const int* y, int* out) {
    int top = 0;
    int* last = (int*)calloc(n + 2, sizeof(int));
    int* version = (int*)calloc(n + 1, sizeof(int));
    for (int r = 1; r <= n; r++) {
        int v = a[r - 1];
        for (int w = v; w >= v - 1; w--)
            if (w >= 1 && last[w] > last[w + 1]) {
                top = add_at(top, 1, n, last[w], -1);
                if (last[w + 1]) top = add_at(top, 1, n, last[w + 1], 1);
            }
        last[v] = r;
        top = add_at(top, 1, n, r, 1);
        if (last[v + 1]) top = add_at(top, 1, n, last[v + 1], -1);
        version[r] = top;
    }
    int previous = 0;
    for (int j = 0; j < q; j++) {
        int l = (x[j] + previous) % n + 1, r = (y[j] + previous) % n + 1;
        if (l > r) {
            int t = l;
            l = r;
            r = t;
        }
        int node = version[r], lo = 1, hi = n, total = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (l <= mid) {
                total += sum_[right_[node]];
                node = left_[node];
                hi = mid;
            } else {
                node = right_[node];
                lo = mid + 1;
            }
        }
        previous = total + sum_[node];
        out[j] = previous;
    }
    free(last);
    free(version);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)malloc(q * sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &x[j], &y[j]);
    count_runs(n, a, q, x, y, out);
    for (int j = 0; j < q; j++) printf("%d ", out[j]);
    printf("\n");
    return 0;
}
