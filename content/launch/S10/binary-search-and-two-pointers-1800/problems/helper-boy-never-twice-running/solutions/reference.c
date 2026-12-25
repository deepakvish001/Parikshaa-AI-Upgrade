#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head_, *next_, *to_, *height_, *now_, *later_;
static char* done_;

static int reaches(int n, int k, int x) {
    memset(done_, 0, 2 * n + 2);
    int size = 0, more = 0;
    now_[size++] = 2;
    for (int used = 0; used <= k && size > 0; used++) {
        more = 0;
        while (size > 0) {
            int s = now_[--size];
            if (done_[s]) continue;
            done_[s] = 1;
            int gate = s / 2, helped = s % 2;
            if (gate == n) return 1;
            for (int e = head_[gate]; e >= 0; e = next_[e]) {
                if (height_[e] <= x) now_[size++] = 2 * to_[e];
                else if (!helped) later_[more++] = 2 * to_[e] + 1;
            }
        }
        int* swap = now_;
        now_ = later_;
        later_ = swap;
        size = more;
    }
    return 0;
}

static int by_value(const void* p, const void* q) {
    int x = *(const int*)p, y = *(const int*)q;
    return (x > y) - (x < y);
}
/* Lane j joins u[j] and v[j] with height h[j]. Returns the smallest strength or -1. */
int least_strength(int n, int m, int k, const int* u, const int* v, const int* h) {
    head_ = (int*)malloc((n + 1) * sizeof(int));
    next_ = (int*)malloc((2 * m + 1) * sizeof(int));
    to_ = (int*)malloc((2 * m + 1) * sizeof(int));
    height_ = (int*)malloc((2 * m + 1) * sizeof(int));
    now_ = (int*)malloc((4 * m + 2) * sizeof(int));
    later_ = (int*)malloc((4 * m + 2) * sizeof(int));
    done_ = (char*)malloc(2 * n + 2);
    int* values = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head_[i] = -1;
    values[0] = 0;
    int e = 0;
    for (int j = 0; j < m; j++) {
        values[j + 1] = h[j];
        for (int side = 0; side < 2; side++) {
            int from = side ? v[j] : u[j];
            to_[e] = side ? u[j] : v[j];
            height_[e] = h[j];
            next_[e] = head_[from];
            head_[from] = e++;
        }
    }
    qsort(values, m + 1, sizeof(int), by_value);
    int lo = 0, hi = m + 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (reaches(n, k, values[mid])) hi = mid;
        else lo = mid + 1;
    }
    return lo <= m ? values[lo] : -1;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* h = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &h[j]);
    printf("%d\n", least_strength(n, m, k, u, v, h));
    return 0;
}
