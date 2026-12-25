#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total(int n, const int* low, const int* high, int t) {
    long long s = 0;
    for (int j = 0; j < n; j++) s += low[j] + t < high[j] ? low[j] + t : high[j];
    return s;
}

/* counts from the right: e[j] <= j, sum k, and d places with e[j] < e[j + 1]; returns 0 if impossible */
static int make_counts(int n, int d, long long k, int* e) {
    int other = n - 1 - d, up = d <= other;
    int few = up ? d : other, many = up ? other : d, at = 1;
    int* low = (int*)calloc(n, sizeof(int));
    int* high = (int*)calloc(n, sizeof(int));
    for (int group = 0; group <= few; group++) {
        int steps = many / (few + 1) + (group < many % (few + 1));
        for (int i = 0; i <= steps && at < n; i++, at++) {
            int rises = i < steps ? !up : up;
            low[at] = rises ? low[at - 1] + 1 : 0;
            high[at] = rises ? at : high[at - 1];
        }
    }
    int ok = total(n, low, high, 0) <= k && k <= total(n, low, high, n);
    if (ok) {
        int good = 0, bad = n + 1;
        while (bad - good > 1) {
            int t = (good + bad) / 2;
            if (total(n, low, high, t) <= k) good = t;
            else bad = t;
        }
        long long rest = k - total(n, low, high, good);
        /* go through the counts from the largest value down, equal values from left to right */
        int* start = (int*)calloc(n + 2, sizeof(int));
        int* order = (int*)calloc(n, sizeof(int));
        for (int j = 0; j < n; j++) {
            e[j] = low[j] + good < high[j] ? low[j] + good : high[j];
            start[n - e[j] + 1]++;
        }
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        for (int j = 0; j < n; j++) order[start[n - e[j]]++] = j;
        for (int i = 0; i < n && rest > 0; i++) {
            if (e[order[i]] < high[order[i]]) {
                e[order[i]]++;
                rest--;
            }
        }
        free(start);
        free(order);
    }
    free(low);
    free(high);
    return ok;
}

/* Write the ranks to line[0..n-1] and return 1, or return 0 if there is no such line. */
int photo_line(int n, int d, long long k, int* line) {
    int* e = (int*)calloc(n, sizeof(int));
    int ok = make_counts(n, d, k, e);
    if (ok) {
        int* tree = (int*)calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) tree[i] = i & -i;
        int top = 1;
        while (top * 2 <= n) top *= 2;
        for (int j = n - 1; j >= 0; j--) {
            int rank = 0, skip = e[j];
            for (int step = top; step > 0; step /= 2) {
                if (rank + step <= n && tree[rank + step] <= skip) {
                    rank += step;
                    skip -= tree[rank];
                }
            }
            rank++;
            line[n - 1 - j] = rank;
            for (int i = rank; i <= n; i += i & -i) tree[i]--;
        }
        free(tree);
    }
    free(e);
    return ok;
}

int main(void) {
    int n, d;
    long long k;
    if (scanf("%d %d %lld", &n, &d, &k) != 3) return 0;
    int* line = (int*)calloc(n, sizeof(int));
    if (!photo_line(n, d, k, line)) {
        printf("-1\n");
    } else {
        for (int i = 0; i < n; i++) printf("%d%c", line[i], i == n - 1 ? '\n' : ' ');
    }
    free(line);
    return 0;
}
