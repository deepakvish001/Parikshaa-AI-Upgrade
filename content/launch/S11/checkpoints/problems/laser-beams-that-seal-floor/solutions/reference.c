#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *cnt, *group, *root;
static int merged = 0, meetings = 0;

static int lead(int a) {
    while (root[a] != a) a = root[a] = root[root[a]];
    return a;
}

static void push(int node) {
    if (group[node] < 0) return;
    for (int child = 2 * node; child <= 2 * node + 1; child++)
        if (cnt[child]) group[child] = group[node];
}

static void pull(int node) {
    int a = 2 * node, b = a + 1;
    cnt[node] = cnt[a] + cnt[b];
    if (!cnt[a]) group[node] = group[b];
    else if (!cnt[b]) group[node] = group[a];
    else if (group[a] >= 0 && group[b] >= 0 && lead(group[a]) == lead(group[b])) group[node] = group[a];
    else group[node] = -1;
}

static void change(int node, int lo, int hi, int at, int beam) {
    if (lo == hi) {
        cnt[node] = beam < 0 ? 0 : 1;
        group[node] = beam;
        return;
    }
    push(node);
    int mid = (lo + hi) / 2;
    if (at <= mid) change(2 * node, lo, mid, at, beam);
    else change(2 * node + 1, mid + 1, hi, at, beam);
    pull(node);
}

static void take(int node, int lo, int hi, int left, int right, int beam) {
    if (right < lo || hi < left || !cnt[node]) return;
    if (left <= lo && hi <= right && group[node] >= 0) {
        meetings += cnt[node];
        int a = lead(group[node]), b = lead(beam);
        if (a != b) {
            root[a] = b;
            merged++;
        }
        return;
    }
    push(node);
    int mid = (lo + hi) / 2;
    take(2 * node, lo, mid, left, right, beam);
    take(2 * node + 1, mid + 1, hi, left, right, beam);
    pull(node);
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int lower(const long long* a, int size, long long key) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
int sealed_patches(int n, const int* x1, const int* y1, const int* x2, const int* y2) {
    long long* heights = (long long*)malloc(n * sizeof(long long));
    long long* events = (long long*)malloc(2 * n * sizeof(long long));
    int flat = 0, size = 0, m = 0;
    for (int i = 0; i < n; i++)
        if (y1[i] == y2[i]) heights[flat++] = y1[i];
    qsort(heights, flat, sizeof(long long), by_value);
    for (int i = 0; i < flat; i++)
        if (size == 0 || heights[size - 1] != heights[i]) heights[size++] = heights[i];
    cnt = (int*)calloc(4 * size + 4, sizeof(int));
    group = (int*)malloc((4 * size + 4) * sizeof(int));
    for (int i = 0; i < 4 * size + 4; i++) group[i] = -1;
    root = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) root[i] = i;
    for (int i = 0; i < n; i++) {
        if (y1[i] == y2[i]) {
            events[m++] = ((long long)x1[i] << 20) | i;
            events[m++] = ((long long)x2[i] << 20) | (2LL << 16) | i;
        } else events[m++] = ((long long)x1[i] << 20) | (1LL << 16) | i;
    }
    qsort(events, m, sizeof(long long), by_value);
    for (int e = 0; e < m; e++) {
        int kind = (int)(events[e] >> 16) & 15, i = (int)(events[e] & 65535);
        if (kind == 1) {
            int left = lower(heights, size, y1[i]);
            int right = lower(heights, size, (long long)y2[i] + 1) - 1;
            if (left <= right) take(1, 0, size - 1, left, right, i);
        } else {
            change(1, 0, size - 1, lower(heights, size, y1[i]), kind == 0 ? i : -1);
        }
    }
    free(heights); free(events); free(cnt); free(group); free(root);
    return meetings - merged;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x1 = (int*)malloc(n * sizeof(int));
    int* y1 = (int*)malloc(n * sizeof(int));
    int* x2 = (int*)malloc(n * sizeof(int));
    int* y2 = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &x1[i], &y1[i], &x2[i], &y2[i]);
    printf("%d\n", sealed_patches(n, x1, y1, x2, y2));
    free(x1); free(y1); free(x2); free(y2);
    return 0;
}
