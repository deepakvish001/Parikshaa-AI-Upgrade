#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long plain(int low, int high, const int* value, const int* mint, const long long* added) {
    long long sum = 0;
    for (int i = low; i < high; i++) sum += value[i] + added[mint[i]];
    return sum;
}

/* value and mint are 0-based. Writes the totals of type 2 into out and returns how many. */
int tray_totals(int n, const int* value, const int* mint, int q, const int* type, const int* a, const int* b, long long* out) {
    int limit = 0;
    while ((limit + 1) * (limit + 1) <= n) limit++;
    int width = limit + 1, blocks = (n - 1) / width + 1, got = 0;
    int* start = (int*)calloc(n + 3, sizeof(int));
    int* trays = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) start[mint[i] + 2]++;
    for (int m = 2; m <= n + 2; m++) start[m] += start[m - 1];
    for (int i = 0; i < n; i++) trays[start[mint[i] + 1]++] = i;
    int** heavy = (int**)calloc(n + 1, sizeof(int*));
    for (int m = 1; m <= n; m++) {
        if (start[m + 1] - start[m] <= limit) continue;
        heavy[m] = (int*)calloc(blocks, sizeof(int));
        for (int p = start[m]; p < start[m + 1]; p++) heavy[m][trays[p] / width]++;
    }
    long long* total = (long long*)calloc(blocks, sizeof(long long));
    long long* added = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i / width] += value[i];
    for (int e = 0; e < q; e++) {
        if (type[e] == 1) {
            int m = a[e];
            long long d = b[e];
            added[m] += d;
            if (heavy[m]) {
                for (int k = 0; k < blocks; k++) total[k] += d * heavy[m][k];
            } else {
                for (int p = start[m]; p < start[m + 1]; p++) total[trays[p] / width] += d;
            }
        } else {
            int low = a[e] - 1, high = b[e] - 1;
            int first = low / width, last = high / width;
            long long answer = 0;
            if (first == last) {
                answer = plain(low, high + 1, value, mint, added);
            } else {
                answer = plain(low, (first + 1) * width, value, mint, added) + plain(last * width, high + 1, value, mint, added);
                for (int k = first + 1; k < last; k++) answer += total[k];
            }
            out[got++] = answer;
        }
    }
    return got;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* value = (int*)malloc(n * sizeof(int));
    int* mint = (int*)malloc(n * sizeof(int));
    int* type = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &value[i]);
    for (int i = 0; i < n; i++) scanf("%d", &mint[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &type[i], &a[i], &b[i]);
    int got = tray_totals(n, value, mint, q, type, a, b, out);
    for (int i = 0; i < got; i++) printf("%lld\n", out[i]);
    return 0;
}
