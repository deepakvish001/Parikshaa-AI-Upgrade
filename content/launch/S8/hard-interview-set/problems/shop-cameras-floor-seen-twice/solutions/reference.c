#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int ys[14005], have[60000];
static long long one[60000], two[60000];

static void change(int node, int lo, int hi, int a, int b, int v) {
    if (a <= lo && hi <= b) {
        have[node] += v;
    } else {
        int mid = (lo + hi) / 2;
        if (a < mid) change(2 * node, lo, mid, a, b, v);
        if (b > mid) change(2 * node + 1, mid, hi, a, b, v);
    }
    long long full = ys[hi] - ys[lo];
    int leaf = hi - lo == 1, left = 2 * node;
    if (have[node] >= 2) {
        one[node] = two[node] = full;
    } else if (have[node] == 1) {
        one[node] = full;
        two[node] = leaf ? 0 : one[left] + one[left + 1];
    } else {
        one[node] = leaf ? 0 : one[left] + one[left + 1];
        two[node] = leaf ? 0 : two[left] + two[left + 1];
    }
}

static int cmp_int(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int where(int m, int value) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (ys[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long seen_twice(int n, const int (*cameras)[4]) {
    for (int i = 0; i < n; i++) {
        ys[2 * i] = cameras[i][1];
        ys[2 * i + 1] = cameras[i][3];
    }
    qsort(ys, 2 * n, sizeof(int), cmp_int);
    int m = 1;
    for (int i = 1; i < 2 * n; i++)
        if (ys[i] != ys[m - 1]) ys[m++] = ys[i];
    static int events[14000][4];
    for (int i = 0; i < n; i++) {
        int a = where(m, cameras[i][1]), b = where(m, cameras[i][3]);
        for (int k = 0; k < 2; k++) {
            int* e = events[2 * i + k];
            e[0] = cameras[i][2 * k];
            e[1] = a;
            e[2] = b;
            e[3] = k ? -1 : 1;
        }
    }
    qsort(events, 2 * n, sizeof(events[0]), cmp_int);
    long long area = 0;
    int prev = events[0][0];
    for (int i = 0; i < 2 * n; i++) {
        int x = events[i][0];
        area += two[1] * (x - prev);
        prev = x;
        change(1, 0, m - 1, events[i][1], events[i][2], events[i][3]);
    }
    return area;
}

int main(void) {
    int n;
    static int cameras[7000][4];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < 4; j++) scanf("%d", &cameras[i][j]);
    printf("%lld\n", seen_twice(n, (const int(*)[4])cameras));
    return 0;
}
