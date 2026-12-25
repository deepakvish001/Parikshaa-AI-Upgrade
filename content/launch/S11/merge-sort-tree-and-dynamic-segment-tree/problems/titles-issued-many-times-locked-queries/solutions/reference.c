#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int enough[1 << 20], more[1 << 20], from[1 << 17], len[1 << 17];
static const int* codes;

static int by_title(const void* a, const void* b) {
    int i = *(const int*)a, j = *(const int*)b;
    if (codes[i] != codes[j]) return codes[i] < codes[j] ? -1 : 1;
    return i - j;
}

static int at_least(const int* a, int count, int value) {
    int lo = 0, hi = count;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return count - lo;
}

static void join(int* pool, int v) {
    int a = from[2 * v], an = a + len[2 * v], b = from[2 * v + 1], bn = b + len[2 * v + 1], t = from[v];
    while (a < an || b < bn) pool[t++] = b >= bn || (a < an && pool[a] <= pool[b]) ? pool[a++] : pool[b++];
}

/* asks[j] is a locked pair {x, y}. Writes one answer per question into out. */
void popular_titles(int n, const int* titles, int m, int q, int (*asks)[2], int* out) {
    int size = 1, used = 0;
    while (size < n) size *= 2;
    codes = titles;
    int* order = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    qsort(order, n, sizeof(int), by_title);
    for (int k = 0; k < size; k++) {
        from[size + k] = used;
        len[size + k] = k < n;
        used += k < n;
    }
    for (int s = 0, first = 0; s < n; s++) {
        int i = order[s];
        if (titles[i] != titles[order[first]]) first = s;
        int seen = s - first + 1;
        enough[from[size + i]] = seen >= m ? order[s - m + 1] + 1 : 0;
        more[from[size + i]] = seen > m ? order[s - m] + 1 : 0;
    }
    for (int v = size - 1; v > 0; v--) {
        from[v] = used;
        len[v] = len[2 * v] + len[2 * v + 1];
        used += len[v];
        join(enough, v);
        join(more, v);
    }
    int last = 0;
    for (int t = 0; t < q; t++) {
        int l = asks[t][0] ^ last, r = asks[t][1] ^ last;
        last = 0;
        for (int a = l - 1 + size, b = r + size; a < b; a /= 2, b /= 2) {
            if (a & 1) {
                last += at_least(enough + from[a], len[a], l) - at_least(more + from[a], len[a], l);
                a++;
            }
            if (b & 1) {
                --b;
                last += at_least(enough + from[b], len[b], l) - at_least(more + from[b], len[b], l);
            }
        }
        out[t] = last;
    }
    free(order);
}

int main(void) {
    int n, q, m;
    if (scanf("%d %d %d", &n, &q, &m) != 3) return 0;
    int* titles = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &titles[i]);
    int (*asks)[2] = malloc(q * sizeof *asks);
    for (int t = 0; t < q; t++) scanf("%d %d", &asks[t][0], &asks[t][1]);
    int* out = malloc(q * sizeof(int));
    popular_titles(n, titles, m, q, asks, out);
    for (int t = 0; t < q; t++) printf("%d\n", out[t]);
    return 0;
}
