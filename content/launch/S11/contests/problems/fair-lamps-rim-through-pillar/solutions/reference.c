#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef long long num;

static const int* xs;
static const int* ys;

static int by_point(const void* a, const void* b) {
    int i = *(const int*)a, j = *(const int*)b;
    if (xs[i] != xs[j]) return xs[i] < xs[j] ? -1 : 1;
    if (ys[i] != ys[j]) return ys[i] < ys[j] ? -1 : 1;
    return 0;
}

static void add_point(int* hull, int* len, int p, int side) {
    while (*len > 1) {
        int a = hull[*len - 2], b = hull[*len - 1];
        num turn = (num)(xs[b] - xs[a]) * (ys[p] - ys[a]) - (num)(ys[b] - ys[a]) * (xs[p] - xs[a]);
        if (side * turn < 0) break;
        (*len)--;
    }
    hull[(*len)++] = p;
}
/* Writes one '1' (lit) or '0' (dark) for every '?' event into out, then '\0'. */
void lamp_answers(int n, const char* kind, const int* x, const int* y, char* out) {
    xs = x;
    ys = y;
    int* end = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) end[i] = n;
    for (int i = 0; i < n; i++)
        if (kind[i] == '-') end[x[i] - 1] = i;
    int size = 1;
    while (size < n) size *= 2;
    int* lamps = (int*)malloc(n * sizeof(int));
    int count = 0;
    for (int i = 0; i < n; i++)
        if (kind[i] == '+') lamps[count++] = i;
    qsort(lamps, count, sizeof(int), by_point);
    int* start = (int*)calloc(2 * size + 1, sizeof(int));
    for (int k = 0; k < count; k++) {
        int i = lamps[k];
        for (int left = i + size, right = end[i] + size; left < right; left >>= 1, right >>= 1) {
            if (left & 1) start[left++ + 1]++;
            if (right & 1) start[--right + 1]++;
        }
    }
    for (int v = 1; v <= 2 * size; v++) start[v] += start[v - 1];
    int total = start[2 * size] + 1;
    int* upper = (int*)malloc(total * sizeof(int));
    int* lower = (int*)malloc(total * sizeof(int));
    int* up_len = (int*)calloc(2 * size, sizeof(int));
    int* low_len = (int*)calloc(2 * size, sizeof(int));
    for (int k = 0; k < count; k++) {
        int i = lamps[k];
        int left = i + size, right = end[i] + size;
        while (left < right) {
            if (left & 1) {
                add_point(upper + start[left], &up_len[left], i, 1);
                add_point(lower + start[left], &low_len[left], i, -1);
                left++;
            }
            if (right & 1) {
                --right;
                add_point(upper + start[right], &up_len[right], i, 1);
                add_point(lower + start[right], &low_len[right], i, -1);
            }
            left >>= 1;
            right >>= 1;
        }
    }
    int made = 0;
    for (int i = 0; i < n; i++) {
        if (kind[i] != '?') continue;
        num px = x[i], py = y[i], need = px * px + py * py;
        int lit = 0;
        for (int node = i + size; node && !lit; node >>= 1) {
            int len = py >= 0 ? up_len[node] : low_len[node];
            if (len == 0) continue;
            const int* hull = (py >= 0 ? upper : lower) + start[node];
            num best;
            if (py == 0) {
                num first = px * x[hull[0]], last = px * x[hull[len - 1]];
                best = first > last ? first : last;
            } else {
                int lo = 0, hi = len - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    int a = hull[mid], b = hull[mid + 1];
                    if (px * (x[b] - x[a]) + py * (y[b] - y[a]) > 0) lo = mid + 1;
                    else hi = mid;
                }
                best = px * x[hull[lo]] + py * y[hull[lo]];
            }
            lit = 2 * best >= need;
        }
        out[made++] = lit ? '1' : '0';
    }
    out[made] = '\0';
    free(end);
    free(lamps);
    free(start);
    free(upper);
    free(lower);
    free(up_len);
    free(low_len);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char* kind = (char*)malloc(n + 1);
    int* x = (int*)calloc(n, sizeof(int));
    int* y = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf(" %c %d", &kind[i], &x[i]) != 2) return 0;
        if (kind[i] != '-' && scanf("%d", &y[i]) != 1) return 0;
    }
    kind[n] = '\0';
    char* out = (char*)malloc(n + 1);
    lamp_answers(n, kind, x, y, out);
    for (int i = 0; out[i]; i++) puts(out[i] == '1' ? "YES" : "NO");
    free(kind);
    free(x);
    free(y);
    free(out);
    return 0;
}
