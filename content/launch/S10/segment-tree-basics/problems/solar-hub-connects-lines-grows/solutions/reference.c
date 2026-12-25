#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size_, kinds;
static int* values;
static long long total_[1 << 18];
static int count_[1 << 18];

static int by_value(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return a < b ? -1 : a > b;
}

static int below(long long limit) {
    int lo = 0, hi = kinds;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] <= limit) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void put(int value, int sign) {
    for (int node = size_ + below(value) - 1; node > 0; node /= 2) {
        total_[node] += (long long)sign * value;
        count_[node] += sign;
    }
}

/* events[j] = {1, i, x} new load, {2, s, 0} trial. Writes capacity[m] and lines[m] for trial m, returns the trials. */
int hub_runs(int n, const int* load, int q, int (*events)[3], long long* capacity_out, int* lines_out) {
    values = (int*)malloc((n + q) * sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++) values[m++] = load[i];
    for (int s = 0; s < q; s++)
        if (events[s][0] == 1) values[m++] = events[s][2];
    qsort(values, m, sizeof(int), by_value);
    kinds = 0;
    for (int i = 0; i < m; i++)
        if (kinds == 0 || values[i] != values[kinds - 1]) values[kinds++] = values[i];
    size_ = 1;
    while (size_ <= kinds) size_ *= 2;
    int* now = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        now[i] = load[i];
        put(load[i], 1);
    }
    int asked = 0;
    for (int s = 0; s < q; s++) {
        int* e = events[s];
        if (e[0] == 1) {
            put(now[e[1] - 1], -1);
            put(e[2], 1);
            now[e[1] - 1] = e[2];
            continue;
        }
        long long capacity = e[1];
        int lines = 0;
        while (1) {
            long long have = 0;
            lines = 0;
            for (int lo = size_, hi = size_ + below(capacity); lo < hi; lo /= 2, hi /= 2)
                if (hi & 1) {
                    --hi;
                    have += total_[hi];
                    lines += count_[hi];
                }
            if (e[1] + have == capacity) break;
            capacity = e[1] + have;
        }
        capacity_out[asked] = capacity;
        lines_out[asked++] = lines;
    }
    free(now);
    free(values);
    return asked;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* load = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    int (*events)[3] = malloc(q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    long long* capacity = (long long*)malloc(q * sizeof(long long));
    int* lines = (int*)malloc(q * sizeof(int));
    int asked = hub_runs(n, load, q, events, capacity, lines);
    for (int m = 0; m < asked; m++) printf("%lld %d\n", capacity[m], lines[m]);
    free(load);
    free(events);
    free(capacity);
    free(lines);
    return 0;
}
