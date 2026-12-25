#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long live[140000], past[140000], lazy[140000];

static void apply(int k, long long t) {
    past[k] += t * live[k];
    lazy[k] += t;
}

static void down(int k) {
    apply(2 * k, lazy[k]);
    apply(2 * k + 1, lazy[k]);
    lazy[k] = 0;
}

static void change(int k, int lo, int hi, int pos, int value) {
    if (lo == hi) {
        live[k] = value;
        return;
    }
    down(k);
    int mid = (lo + hi) / 2;
    if (pos <= mid) change(2 * k, lo, mid, pos, value);
    else change(2 * k + 1, mid + 1, hi, pos, value);
    live[k] = live[2 * k] + live[2 * k + 1];
    past[k] = past[2 * k] + past[2 * k + 1];
}

static void tick(int k, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        apply(k, 1);
        return;
    }
    int mid = (lo + hi) / 2;
    tick(2 * k, lo, mid, l, r);
    tick(2 * k + 1, mid + 1, hi, l, r);
    past[k] = past[2 * k] + past[2 * k + 1] + lazy[k] * live[k];
}

static long long total(int k, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return past[k];
    down(k);
    int mid = (lo + hi) / 2;
    return total(2 * k, lo, mid, l, r) + total(2 * k + 1, mid + 1, hi, l, r);
}

void count_recoveries(int n, const int* w, int q, const int* l, const int* r, long long* answer) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < n; j++) head[j] = -1;
    for (int i = 0; i < q; i++) {
        next[i] = head[r[i] - 1];
        head[r[i] - 1] = i;
    }
    int lows = 0, highs = 0;
    for (int j = 0; j < n; j++) {
        while (lows > 0 && w[low[lows - 1]] > w[j]) change(1, 0, n - 1, low[--lows], 0);
        low[lows++] = j;
        change(1, 0, n - 1, j, 1);
        while (highs > 0 && w[high[highs - 1]] <= w[j]) highs--;
        int start = highs == 0 ? 0 : high[highs - 1] + 1;
        high[highs++] = j;
        tick(1, 0, n - 1, start, j);
        for (int i = head[j]; i >= 0; i = next[i]) answer[i] = total(1, 0, n - 1, l[i] - 1, j);
    }
    free(head);
    free(next);
    free(low);
    free(high);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    count_recoveries(n, w, q, l, r, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    free(w);
    free(l);
    free(r);
    free(answer);
    return 0;
}
