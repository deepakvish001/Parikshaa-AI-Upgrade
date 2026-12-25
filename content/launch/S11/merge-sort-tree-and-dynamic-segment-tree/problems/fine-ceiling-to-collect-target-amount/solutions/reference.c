#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int rolls[1 << 20], start[1 << 17], len[1 << 17], first[1 << 17], by_fine[1 << 17];
static long long paid[1 << 20], high[1 << 17];
static const int* owed;

static int cheaper(const void* a, const void* b) {
    int i = *(const int*)a, j = *(const int*)b;
    if (owed[i] != owed[j]) return owed[i] < owed[j] ? -1 : 1;
    return i - j;
}

static int below(int v, int value) {
    int lo = 0, hi = len[v];
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (rolls[start[v] + mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* asks[j] is {l, r, target}. Writes the smallest ceiling of each question, or -1, into out. */
void fine_ceilings(int n, const int* fines, int q, long long (*asks)[3], long long* out) {
    int size = 1, used = 0, sums = 0;
    while (size < n) size *= 2;
    owed = fines;
    for (int i = 0; i < n; i++) by_fine[i] = i;
    qsort(by_fine, n, sizeof(int), cheaper);
    for (int k = 0; k < size; k++) {
        start[size + k] = used;
        len[size + k] = k < n;
        high[size + k] = fines[by_fine[k < n ? k : n - 1]];
        if (k < n) rolls[used++] = by_fine[k] + 1;
    }
    for (int v = size - 1; v > 0; v--) {
        int a = start[2 * v], an = a + len[2 * v], b = start[2 * v + 1], bn = b + len[2 * v + 1];
        start[v] = used;
        len[v] = len[2 * v] + len[2 * v + 1];
        high[v] = high[2 * v + 1];
        while (a < an || b < bn) rolls[used++] = b >= bn || (a < an && rolls[a] < rolls[b]) ? rolls[a++] : rolls[b++];
    }
    for (int v = 1; v < 2 * size; v++) {
        first[v] = sums;
        paid[sums++] = 0;
        for (int i = 0; i < len[v]; i++, sums++) paid[sums] = paid[sums - 1] + fines[rolls[start[v] + i] - 1];
    }
    for (int t = 0; t < q; t++) {
        int l = asks[t][0], r = asks[t][1];
        long long target = asks[t][2], many = r - l + 1, full = 0, low = 0;
        if (paid[first[1] + r] - paid[first[1] + l - 1] < target) {
            out[t] = -1;
            continue;
        }
        int v = 1;
        while (v < size) {
            v *= 2;
            int a = below(v, l), b = below(v, r + 1);
            long long money = paid[first[v] + b] - paid[first[v] + a];
            if (low + money + high[v] * (many - full - (b - a)) < target) {
                full += b - a;
                low += money;
                v++;
            }
        }
        long long rest = many - full;
        out[t] = (target - low + rest - 1) / rest;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* fines = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fines[i]);
    long long (*asks)[3] = malloc(q * sizeof *asks);
    for (int t = 0; t < q; t++) scanf("%lld %lld %lld", &asks[t][0], &asks[t][1], &asks[t][2]);
    long long* out = malloc(q * sizeof(long long));
    fine_ceilings(n, fines, q, asks, out);
    for (int t = 0; t < q; t++) printf("%lld\n", out[t]);
    return 0;
}
