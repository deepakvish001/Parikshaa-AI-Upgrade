#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int K, size_;
static int cnt[1 << 18];
static long long sums[1 << 18][6];

static void pull(int node) {
    int left = 2 * node, shift = cnt[left] % K;
    cnt[node] = cnt[left] + cnt[left + 1];
    for (int j = 0; j < K; j++) {
        int t = (j + shift) % K;
        sums[node][t] = sums[left][t] + sums[left + 1][j];
    }
}

/* events[j] = {1, i, 0} switch, {2, i, x} new reading, {3, l, r} walk. Writes the totals to out, returns how many. */
int inspection_totals(int k, int n, const int* reading, int q, int (*events)[3], long long* out) {
    K = k;
    size_ = 1;
    while (size_ < n) size_ *= 2;
    int* value = (int*)malloc(n * sizeof(int));
    char* cut = (char*)calloc(n, 1);
    for (int i = 0; i < n; i++) {
        value[i] = reading[i];
        cnt[size_ + i] = 1;
        sums[size_ + i][0] = reading[i];
    }
    for (int node = size_ - 1; node > 0; node--) pull(node);
    int m = 0, first[64], last[64];
    for (int s = 0; s < q; s++) {
        int* e = events[s];
        if (e[0] != 3) {
            int i = e[1] - 1;
            if (e[0] == 1) cut[i] ^= 1;
            else value[i] = e[2];
            cnt[size_ + i] = cut[i] ? 0 : 1;
            sums[size_ + i][0] = cut[i] ? 0 : value[i];
            for (int node = (size_ + i) / 2; node > 0; node /= 2) pull(node);
            continue;
        }
        int f = 0, g = 0;
        for (int lo = e[1] - 1 + size_, hi = e[2] + size_; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[f++] = lo++;
            if (hi & 1) last[g++] = --hi;
        }
        while (g > 0) first[f++] = last[--g];
        int before = 0;
        long long total = 0;
        for (int x = 0; x < f; x++) {
            total += sums[first[x]][(K - 1 - before % K + K) % K];
            before += cnt[first[x]];
        }
        out[m++] = total;
    }
    free(value);
    free(cut);
    return m;
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    int* reading = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &reading[i]);
    int (*events)[3] = malloc(q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = inspection_totals(k, n, reading, q, events, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    free(reading);
    free(events);
    free(out);
    return 0;
}
