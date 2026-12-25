#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size = 1;
static long long *total, *low, *high;

static long long smaller(long long a, long long b) { return a < b ? a : b; }
static long long larger(long long a, long long b) { return a > b ? a : b; }

static void change(int i, long long x) {
    int v = size + i;
    total[v] += x;
    low[v] -= x;
    high[v] += x;
    for (v >>= 1; v; v >>= 1) {
        int a = 2 * v, b = a + 1;
        total[v] = total[a] + total[b];
        low[v] = smaller(low[a], low[b] - total[a]);
        high[v] = larger(high[b], high[a] + total[b]);
    }
}

static long long room(int i) {
    int v = size + i;
    long long best_low = low[v], best_high = high[v] - total[v];
    long long after = total[v], before = 0;
    for (; v > 1; v >>= 1) {
        int side = v ^ 1;
        if (v & 1) {
            best_high = larger(best_high, high[side] + before);
            before += total[side];
        } else {
            best_low = smaller(best_low, low[side] - after);
            after += total[side];
        }
    }
    return best_low - best_high;
}

/* Event e (from 0) is kind[e], first[e], x[e]: (1, model, x) or (2, k, 0). Writes the promised numbers
   to answer and returns how many there are. */
int promised_beads(int m, const long long* stock, int n, const int* left, const int* right, int q, const int* kind,
                   const int* first, const long long* x, long long* answer) {
    const long long INF = 1000000000000000LL;
    long long* pre = (long long*)calloc(m + 1, sizeof(long long));
    for (int j = 0; j < m; j++) pre[j + 1] = pre[j] + stock[j];
    while (size < n) size *= 2;
    total = (long long*)calloc(2 * size, sizeof(long long));
    low = (long long*)malloc(2 * size * sizeof(long long));
    high = (long long*)malloc(2 * size * sizeof(long long));
    for (int v = 0; v < 2 * size; v++) {
        low[v] = INF;
        high[v] = -INF;
    }
    for (int i = 0; i < n; i++) {
        low[size + i] = pre[right[i]];
        high[size + i] = pre[left[i] - 1];
    }
    for (int v = size - 1; v; v--) {
        low[v] = smaller(low[2 * v], low[2 * v + 1]);
        high[v] = larger(high[2 * v], high[2 * v + 1]);
    }
    long long* got = (long long*)calloc(q + 1, sizeof(long long));
    int count = 0;
    for (int e = 1; e <= q; e++) {
        int i = first[e - 1];
        if (kind[e - 1] == 1) {
            got[e] = smaller(x[e - 1], room(i - 1));
            change(i - 1, got[e]);
            answer[count++] = got[e];
        } else {
            change(first[i - 1] - 1, -got[i]);
        }
    }
    free(pre);
    free(got);
    free(total);
    free(low);
    free(high);
    return count;
}

int main(void) {
    int m, n, q;
    if (scanf("%d %d %d", &m, &n, &q) != 3) return 0;
    long long* stock = (long long*)malloc(m * sizeof(long long));
    for (int j = 0; j < m; j++) scanf("%lld", &stock[j]);
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &left[i], &right[i]);
    int* kind = (int*)malloc(q * sizeof(int));
    int* first = (int*)malloc(q * sizeof(int));
    long long* x = (long long*)calloc(q, sizeof(long long));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int e = 0; e < q; e++) {
        scanf("%d %d", &kind[e], &first[e]);
        if (kind[e] == 1) scanf("%lld", &x[e]);
    }
    int count = promised_beads(m, stock, n, left, right, q, kind, first, x, answer);
    for (int i = 0; i < count; i++) printf("%lld\n", answer[i]);
    free(stock);
    free(left);
    free(right);
    free(kind);
    free(first);
    free(x);
    free(answer);
    return 0;
}
