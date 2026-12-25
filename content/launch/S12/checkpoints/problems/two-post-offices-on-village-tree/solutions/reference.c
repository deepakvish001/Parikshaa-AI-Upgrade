#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M_ 50005
static long long in_[M_], down_[M_], dist_[M_], all_[M_];
static int heavy_[M_], second_[M_], head_[M_], nxt_[M_], order_[M_], level_[M_], stack_[M_], pos_[M_], finish_[M_], path_[M_];

static int deepest_(int from, long long weight) {
    int lo = pos_[from], hi = finish_[from] - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (2 * in_[order_[mid]] > weight) lo = mid;
        else hi = mid - 1;
    }
    return order_[lo];
}

/* arrays are indexed 1..n (parent and length from 2). Returns the smallest cost. */
long long cheapest_two(int n, const int* w, const int* parent, const int* length) {
    for (int v = 1; v <= n; v++) in_[v] = w[v];
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        in_[p] += in_[v];
        down_[p] += down_[v] + in_[v] * length[v];
        nxt_[v] = head_[p];
        head_[p] = v;
        if (!heavy_[p] || in_[v] > in_[heavy_[p]]) {
            second_[p] = heavy_[p];
            heavy_[p] = v;
        } else if (!second_[p] || in_[v] > in_[second_[p]]) {
            second_[p] = v;
        }
    }
    long long total = in_[1];
    all_[1] = down_[1];
    for (int v = 2; v <= n; v++) {
        dist_[v] = dist_[parent[v]] + length[v];
        all_[v] = all_[parent[v]] + (total - 2 * in_[v]) * length[v];
    }
    int top = 0, count = 0;
    stack_[top++] = 1;
    while (top > 0) {
        int v = stack_[--top];
        order_[count++] = v;
        for (int c = head_[v]; c; c = nxt_[c]) {
            level_[c] = level_[v] + 1;
            if (c != heavy_[v]) stack_[top++] = c;
        }
        if (heavy_[v]) stack_[top++] = heavy_[v];
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order_[i];
        pos_[v] = i;
        finish_[v] = heavy_[v] ? finish_[heavy_[v]] : i + 1;
    }
    long long best = -1;
    for (int k = 0; k < n; k++) {
        int v = order_[k], depth = level_[v];
        path_[depth] = v;
        if (v == 1) continue;
        long long mine = in_[v], rest = total - mine;
        int low = deepest_(v, mine);
        long long cost = all_[low] - (all_[v] - down_[v]) - rest * (dist_[low] - dist_[v]);
        int lo = 0, hi = depth - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (2 * in_[path_[mid]] > total + mine) lo = mid;
            else hi = mid - 1;
        }
        int a = path_[lo];
        int c = heavy_[a] == path_[lo + 1] ? second_[a] : heavy_[a];
        int high = a;
        if (c && 2 * in_[c] > rest) high = deepest_(c, rest);
        cost += all_[high] - down_[v] - mine * (dist_[v] + dist_[high] - 2 * dist_[a]);
        if (best < 0 || cost < best) best = cost;
    }
    return best;
}

int main(void) {
    static int w[50005], parent[50005], length[50005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &length[i]);
    printf("%lld\n", cheapest_two(n, w, parent, length));
    return 0;
}
