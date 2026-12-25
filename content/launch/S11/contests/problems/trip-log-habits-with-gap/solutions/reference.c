#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* log is a string of length n, gaps holds q values of g. Writes one count for each g to out. */
void count_habits(const char* log, int q, const int* gaps, long long* out) {
    int n = strlen(log);
    int* order = (int*)malloc(n * sizeof(int));
    int* rnk = (int*)malloc(n * sizeof(int));
    long long* keys = (long long*)malloc(n * sizeof(long long));
    long long* packed = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) rnk[i] = log[i];
    for (int width = 1;; width *= 2) {
        for (int i = 0; i < n; i++) {
            keys[i] = rnk[i] * 100000LL + (i + width < n ? rnk[i + width] + 1 : 0);
            packed[i] = keys[i] * 65536 + i;
        }
        qsort(packed, n, sizeof(long long), by_value);
        int groups = 0;
        for (int p = 0; p < n; p++) {
            order[p] = (int)(packed[p] & 65535);
            if (p > 0 && keys[order[p]] != keys[order[p - 1]]) groups++;
            rnk[order[p]] = groups;
        }
        if (groups == n - 1) break;
    }
    int* common = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0, same = 0; i < n; i++) {
        if (rnk[i] == 0) {
            same = 0;
            continue;
        }
        int j = order[rnk[i] - 1];
        while (i + same < n && j + same < n && log[i + same] == log[j + same]) same++;
        common[rnk[i]] = same;
        if (same > 0) same--;
    }
    long long* ramp = (long long*)calloc(n + 1, sizeof(long long));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    int* depths = (int*)calloc(n + 2, sizeof(int));
    int* lows = (int*)calloc(n + 2, sizeof(int));
    int* highs = (int*)calloc(n + 2, sizeof(int));
    int size = 1;
    lows[0] = n;
    highs[0] = -1;
    for (int p = 1; p <= n; p++) {
        int here = common[p], low = order[p - 1], high = order[p - 1];
        while (depths[size - 1] > here) {
            size--;
            int depth = depths[size];
            if (lows[size] < low) low = lows[size];
            if (highs[size] > high) high = highs[size];
            int above = here > depths[size - 1] ? here : depths[size - 1];
            int spread = high - low;
            if (spread > above) {
                ramp[spread - above]++;
                if (spread > depth) ramp[spread - depth]--;
            }
        }
        if (depths[size - 1] == here) {
            if (low < lows[size - 1]) lows[size - 1] = low;
            if (high > highs[size - 1]) highs[size - 1] = high;
        } else {
            depths[size] = here;
            lows[size] = low;
            highs[size] = high;
            size++;
        }
    }
    long long bigger = 0;
    for (int g = n - 1; g >= 0; g--) {
        bigger += ramp[g + 1];
        total[g] = total[g + 1] + bigger;
    }
    for (int j = 0; j < q; j++) out[j] = total[gaps[j]];
    free(order); free(rnk); free(keys); free(packed); free(common);
    free(ramp); free(total); free(depths); free(lows); free(highs);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char* log = (char*)malloc(n + 1);
    scanf("%s", log);
    int* gaps = (int*)malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) scanf("%d", &gaps[j]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    count_habits(log, q, gaps, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    return 0;
}
