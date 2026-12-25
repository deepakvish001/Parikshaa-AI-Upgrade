#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size_;
static long long count_[1 << 18], moment_[1 << 18];

static long long prefix(const long long* tree, int end) {
    long long total = 0;
    for (int lo = size_, hi = size_ + end; lo < hi; lo /= 2, hi /= 2)
        if (hi & 1) total += tree[--hi];
    return total;
}

/* events[j] = {1, i, v} new house count, {2, l, r} question. Writes the answers to out, returns how many. */
int wire_needed(int n, const int* x, const int* w, int q, int (*events)[3], long long* out) {
    size_ = 1;
    while (size_ <= n) size_ *= 2;
    for (int i = 0; i < n; i++) {
        count_[size_ + i] = w[i];
        moment_[size_ + i] = (long long)w[i] * x[i];
    }
    for (int node = size_ - 1; node > 0; node--) {
        count_[node] = count_[2 * node] + count_[2 * node + 1];
        moment_[node] = moment_[2 * node] + moment_[2 * node + 1];
    }
    int m = 0;
    for (int s = 0; s < q; s++) {
        int t = events[s][0], a = events[s][1], b = events[s][2];
        if (t == 1) {
            long long more = b - count_[size_ + a - 1];
            for (int node = size_ + a - 1; node > 0; node /= 2) {
                count_[node] += more;
                moment_[node] += more * x[a - 1];
            }
            continue;
        }
        long long before = prefix(count_, a - 1), upto = prefix(count_, b), houses = upto - before;
        if (houses == 0) {
            out[m++] = 0;
            continue;
        }
        long long need = before + (houses + 1) / 2;
        int node = 1;
        while (node < size_) {
            node *= 2;
            if (count_[node] < need) {
                need -= count_[node];
                node++;
            }
        }
        int p = node - size_;
        long long near = prefix(count_, p + 1), near_moment = prefix(moment_, p + 1);
        long long left = x[p] * (near - before) - (near_moment - prefix(moment_, a - 1));
        long long right = (prefix(moment_, b) - near_moment) - x[p] * (upto - near);
        out[m++] = left + right;
    }
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int (*events)[3] = malloc(q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = wire_needed(n, x, w, q, events, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    free(x);
    free(w);
    free(events);
    free(out);
    return 0;
}
