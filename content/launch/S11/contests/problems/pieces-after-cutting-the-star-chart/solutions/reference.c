#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_[100005], active_[1 << 18], group_[1 << 18];
static long long crossings_;
static int find_root(int a) {
while (parent_[a] != a) a = parent_[a] = parent_[parent_[a]];
return a;
}
static void pull(int node) {
int a = 2 * node, b = a + 1;
active_[node] = active_[a] + active_[b];
if (!active_[a]) group_[node] = group_[b];
else if (!active_[b]) group_[node] = group_[a];
else if (group_[a] >= 0 && group_[b] >= 0 && find_root(group_[a]) == find_root(group_[b])) group_[node] = group_[a];
else group_[node] = -1;
}
static void cross_cut(int node, int low, int high, int left, int right, int cut) {
if (right <= low || high <= left || !active_[node]) return;
if (left <= low && high <= right && group_[node] >= 0) {
crossings_ += active_[node];
int a = find_root(cut), b = find_root(group_[node]);
if (a != b) parent_[a] = b;
return;
}
int mid = (low + high) / 2;
cross_cut(2 * node, low, mid, left, right, cut);
cross_cut(2 * node + 1, mid, high, left, right, cut);
pull(node);
}
static int by_value(const void* a, const void* b) {
long long x = *(const long long*)a, y = *(const long long*)b;
return (x > y) - (x < y);
}
static int below(const long long* h, int m, long long y) {
int low = 0, high = m;
while (low < high) {
int mid = (low + high) / 2;
if (h[mid] < y) low = mid + 1;
else high = mid;
}
return low;
}

/* Returns the number of pieces of paper. */
long long count_pieces(int n, const int* x1, const int* y1, const int* x2, const int* y2) {
    long long* heights = (long long*)calloc(n + 1, sizeof(long long));
    long long* events = (long long*)calloc(2 * n + 1, sizeof(long long));
    int m = 0, count = 0;
    for (int i = 0; i < n; i++) {
        parent_[i] = i;
        if (y1[i] == y2[i]) {
            heights[m++] = y1[i];
            events[count++] = x1[i] * 1000000LL + i;
            events[count++] = x2[i] * 1000000LL + 100000 + i;
        } else {
            events[count++] = x1[i] * 1000000LL + 200000 + i;
        }
    }
    qsort(heights, m, sizeof(long long), by_value);
    qsort(events, count, sizeof(long long), by_value);
    int size = 1;
    while (size < m) size *= 2;
    for (int i = 0; i < 2 * size; i++) active_[i] = 0, group_[i] = -1;
    crossings_ = 0;
    for (int k = 0; k < count; k++) {
        int code = (int)(events[k] % 1000000), kind = code / 100000, i = code % 100000;
        if (kind == 2) {
            cross_cut(1, 0, size, below(heights, m, y1[i]), below(heights, m, y2[i]), i);
        } else {
            int node = size + below(heights, m, y1[i]);
            active_[node] = kind == 0;
            group_[node] = kind == 0 ? i : -1;
            for (node /= 2; node; node /= 2) pull(node);
        }
    }
    int groups = 0;
    for (int i = 0; i < n; i++) groups += find_root(i) == i;
    free(heights);
    free(events);
    return crossings_ - n + groups + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* all = (int*)calloc(4 * n, sizeof(int));
    int *x1 = all, *y1 = all + n, *x2 = all + 2 * n, *y2 = all + 3 * n;
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &x1[i], &y1[i], &x2[i], &y2[i]);
    printf("%lld\n", count_pieces(n, x1, y1, x2, y2));
    return 0;
}
