#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* all;

static int by_reach(const void* a, const void* b) {
    int i = *(const int*)a, j = *(const int*)b;
    return all[4 * i] + all[4 * i + 1] - all[4 * j] - all[4 * j + 1];
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int lower(const int* a, int len, int x) {
    int lo = 0, hi = len;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static long long chain(int n, const int* smith, long long* routes_out, int* ends) {
    const long long mod = 1000000007LL;
    int* skills = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) skills[i] = smith[4 * i], order[i] = i;
    qsort(skills, n, sizeof(int), by_value);
    int different = 0;
    for (int i = 0; i < n; i++)
        if (different == 0 || skills[different - 1] != skills[i]) skills[different++] = skills[i];
    int size = 1, depth = 1;
    while (size < different) size *= 2, depth++;
    all = smith;
    qsort(order, n, sizeof(int), by_reach);
    int* count = (int*)calloc(2 * size, sizeof(int));
    int* start = (int*)malloc((2 * size + 1) * sizeof(int));
    for (int i = 0; i < n; i++)
        for (int node = size + lower(skills, different, smith[4 * i]); node; node >>= 1) count[node]++;
    start[0] = 0;
    for (int k = 0; k < 2 * size; k++) start[k + 1] = start[k] + count[k], count[k] = 0;
    int cells = start[2 * size] + 2 * size + 1;
    int* reach = (int*)malloc(cells * sizeof(int));
    int* top = (int*)calloc(cells, sizeof(int));
    long long* num = (long long*)calloc(cells, sizeof(long long));
    int* place = (int*)malloc((size_t)n * depth * sizeof(int));
    for (int t = 0; t < n; t++) {
        int i = order[t], level = 0;
        for (int node = size + lower(skills, different, smith[4 * i]); node; node >>= 1, level++) {
            place[i * depth + level] = count[node];
            reach[start[node] + count[node]++] = smith[4 * i] + smith[4 * i + 1];
        }
    }
    long long answer = 0, routes = 0;
    for (int j = 0; j < n; j++) {
        int s = smith[4 * j], d = smith[4 * j + 2], v = smith[4 * j + 3];
        int lo = size + lower(skills, different, s - d);
        int hi = size + lower(skills, different, s + 1);
        int nodes[80], used = 0, best = 0;
        long long ways = 0;
        for (; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) nodes[used++] = lo++;
            if (hi & 1) nodes[used++] = --hi;
        }
        for (int a = 0; a < used; a++) {
            int node = nodes[a], base = start[node] + node;
            for (int k = count[node] - lower(reach + start[node], count[node], s); k; k &= k - 1) {
                if (top[base + k] > best) best = top[base + k], ways = num[base + k];
                else if (top[base + k] == best) ways += num[base + k];
            }
        }
        int total = best + v;
        ends[j] = total;
        ways = best ? ways % mod : 1;
        if (total > answer) answer = total, routes = ways;
        else if (total == answer) routes = (routes + ways) % mod;
        int level = 0;
        for (int node = size + lower(skills, different, s); node; node >>= 1, level++) {
            int m = count[node], base = start[node] + node;
            for (int k = m - place[j * depth + level]; k <= m; k += k & -k) {
                if (total > top[base + k]) top[base + k] = total, num[base + k] = ways;
                else if (total == top[base + k]) num[base + k] = (num[base + k] + ways) % mod;
            }
        }
    }
    *routes_out = routes;
    free(skills), free(order), free(count), free(start), free(reach), free(top), free(num), free(place);
    return answer;
}

static int by_span(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return x[0] != y[0] ? x[0] - y[0] : x[1] - y[1];
}

/* smith[4*i .. 4*i+3] are s, r, d, v. Returns the total; writes the best routes modulo 1000000007 and the goldsmiths in all of them. */
long long best_crown(int n, const int* smith, long long* routes_out, long long* must_out) {
    int* ahead = (int*)malloc(n * sizeof(int));
    int* behind = (int*)malloc(n * sizeof(int));
    int* mirrored = (int*)malloc(4 * n * sizeof(int));
    int* spans = (int*)malloc(2 * n * sizeof(int));
    long long answer = chain(n, smith, routes_out, ahead), other;
    for (int i = 0; i < n; i++) {
        const int* x = smith + 4 * (n - 1 - i);
        mirrored[4 * i] = 100001 - x[0], mirrored[4 * i + 1] = x[2];
        mirrored[4 * i + 2] = x[1], mirrored[4 * i + 3] = x[3];
    }
    chain(n, mirrored, &other, behind);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (ahead[i] + behind[n - 1 - i] - smith[4 * i + 3] == answer)
            spans[2 * size] = ahead[i] - smith[4 * i + 3], spans[2 * size + 1] = ahead[i], size++;
    qsort(spans, size, 2 * sizeof(int), by_span);
    long long must = 0;
    int far = 0;
    for (int k = 0; k < size; k++) {
        int a = spans[2 * k], b = spans[2 * k + 1];
        if (a >= far && (k + 1 == size || spans[2 * k + 2] >= b)) must++;
        if (b > far) far = b;
    }
    *must_out = must;
    free(ahead), free(behind), free(mirrored), free(spans);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* smith = (int*)malloc(4 * n * sizeof(int));
    for (int i = 0; i < 4 * n; i++) scanf("%d", &smith[i]);
    long long routes, must;
    long long total = best_crown(n, smith, &routes, &must);
    printf("%lld %lld %lld\n", total, routes, must);
    free(smith);
    return 0;
}
