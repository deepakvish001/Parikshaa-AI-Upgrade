#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int pool[1 << 20], start[1 << 17], len[1 << 17];

static int below(int v, int value) {
    int lo = 0, hi = len[v];
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pool[start[v] + mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static int fits(int v, int x, int y) { return below(v, y + 1) - below(v, x); }

/* asks[j] is {e, k, x, y} with the locked start e. Writes one answer per question into out. */
void kth_books(int n, const int* pages, int q, int (*asks)[4], int* out) {
    int size = 1, used = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) {
        start[size + i] = used;
        len[size + i] = i < n;
        if (i < n) pool[used++] = pages[i];
    }
    for (int v = size - 1; v > 0; v--) {
        int a = start[2 * v], an = a + len[2 * v], b = start[2 * v + 1], bn = b + len[2 * v + 1];
        start[v] = used;
        len[v] = len[2 * v] + len[2 * v + 1];
        while (a < an || b < bn) pool[used++] = b >= bn || (a < an && pool[a] <= pool[b]) ? pool[a++] : pool[b++];
    }
    int last = 0;
    for (int t = 0; t < q; t++) {
        int k = asks[t][1], x = asks[t][2], y = asks[t][3];
        int node = (asks[t][0] ^ last) - 1 + size, answer = -1;
        while (1) {
            while (node % 2 == 0) node /= 2;
            int fit = fits(node, x, y);
            if (fit >= k) {
                while (node < size) {
                    node *= 2;
                    fit = fits(node, x, y);
                    if (fit < k) {
                        k -= fit;
                        node++;
                    }
                }
                answer = node - size + 1;
                break;
            }
            k -= fit;
            node++;
            if ((node & (node - 1)) == 0) break;
        }
        out[t] = answer;
        last = answer > 0 ? answer : 0;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* pages = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pages[i]);
    int (*asks)[4] = malloc(q * sizeof *asks);
    for (int t = 0; t < q; t++) scanf("%d %d %d %d", &asks[t][0], &asks[t][1], &asks[t][2], &asks[t][3]);
    int* out = malloc(q * sizeof(int));
    kth_books(n, pages, q, asks, out);
    for (int t = 0; t < q; t++) printf("%d\n", out[t]);
    return 0;
}
