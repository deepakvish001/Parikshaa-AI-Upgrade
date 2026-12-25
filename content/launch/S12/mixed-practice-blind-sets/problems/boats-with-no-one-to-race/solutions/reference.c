#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree_[1 << 18], values_[40005], own_[40005], partner_[40005];

static void add_at(int* tree, int n, int at, int x) {
    for (at++; at <= n; at += at & -at) tree[at] += x;
}

static int by_int(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

static int first_at_least(int len, int value) {
    int lo = 0, hi = len;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values_[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void nearest_partner(int n, const int* a, int len, int D, int forward, int* out) {
    int size = 1;
    while (size < len) size *= 2;
    for (int i = 0; i < 2 * size; i++) tree_[i] = -1;
    for (int step = 0; step < n; step++) {
        int i = forward ? step : n - 1 - step;
        int lo = size + first_at_least(len, a[i] - D), hi = size + first_at_least(len, a[i] + D + 1);
        int best = -1;
        for (; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) {
                if (tree_[lo] > best) best = tree_[lo];
                lo++;
            }
            if (hi & 1) {
                --hi;
                if (tree_[hi] > best) best = tree_[hi];
            }
        }
        out[i] = best;
        for (int node = size + first_at_least(len, a[i]); node; node >>= 1) tree_[node] = step;
    }
}

/* Race j is the entries from[j] to to[j], 1-based. Writes the number that sits out each race. */
void sit_out(int D, int n, const int* lengths, int q, const int* from, const int* to, int* answers) {
    static int left[40005], right[40005], enter_head[40005], enter_next[40005], ask_head[40005], ask_next[40005];
    int len = 0;
    for (int i = 0; i < n; i++) values_[i] = lengths[i];
    qsort(values_, n, sizeof(int), by_int);
    for (int i = 0; i < n; i++)
        if (len == 0 || values_[len - 1] != values_[i]) values_[len++] = values_[i];
    nearest_partner(n, lengths, len, D, 1, left);
    nearest_partner(n, lengths, len, D, 0, right);
    for (int i = 0; i < n; i++) {
        right[i] = right[i] < 0 ? n : n - 1 - right[i];
        enter_head[i] = ask_head[i] = -1;
    }
    for (int i = 0; i < n; i++)
        if (left[i] + 1 < n) {
            enter_next[i] = enter_head[left[i] + 1];
            enter_head[left[i] + 1] = i;
        }
    for (int j = 0; j < q; j++) {
        ask_next[j] = ask_head[from[j] - 1];
        ask_head[from[j] - 1] = j;
    }
    for (int l = 0; l < n; l++) {
        for (int i = enter_head[l]; i >= 0; i = enter_next[i]) {
            add_at(own_, n, i, 1);
            if (right[i] < n) add_at(partner_, n, right[i], 1);
        }
        if (l > 0 && left[l - 1] < l - 1) {
            add_at(own_, n, l - 1, -1);
            if (right[l - 1] < n) add_at(partner_, n, right[l - 1], -1);
        }
        for (int j = ask_head[l]; j >= 0; j = ask_next[j]) {
            int total = 0;
            for (int at = to[j]; at > 0; at &= at - 1) total += own_[at] - partner_[at];
            answers[j] = total;
        }
    }
}

int main(void) {
    static int lengths[40005], from[40005], to[40005], answers[40005];
    int n, q, D;
    if (scanf("%d %d %d", &n, &q, &D) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &lengths[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &from[j], &to[j]);
    sit_out(D, n, lengths, q, from, to, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
