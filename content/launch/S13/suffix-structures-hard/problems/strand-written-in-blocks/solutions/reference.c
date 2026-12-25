#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_long(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static void by_code(int n, const int* code, const int* second, int* order, int* cnt, int width) {
    memset(cnt, 0, width * sizeof(int));
    for (int i = 0; i < n; i++) cnt[code[i] + 1]++;
    for (int i = 1; i < width; i++) cnt[i] += cnt[i - 1];
    for (int i = 0; i < n; i++) order[cnt[code[second[i]]]++] = second[i];
}

/* Sort the suffixes of a list of n numbers below n by doubling. */
static void suffix_order(int n, const int* first, int* order) {
    int *code = malloc(n * sizeof(int)), *second = malloc(n * sizeof(int));
    int *fresh = calloc(n, sizeof(int)), *cnt = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) code[i] = first[i], second[i] = i;
    by_code(n, code, second, order, cnt, n + 1);
    for (int step = 1;; step *= 2) {
        int p = 0, r = 0;
        for (int i = n > step ? n - step : 0; i < n; i++) second[p++] = i;
        for (int i = 0; i < n; i++)
            if (order[i] >= step) second[p++] = order[i] - step;
        by_code(n, code, second, order, cnt, n + 1);
        fresh[order[0]] = 0;
        for (int i = 1; i < n; i++) {
            int x = order[i], y = order[i - 1];
            int a = x + step < n ? code[x + step] : -1, b = y + step < n ? code[y + step] : -1;
            if (code[x] != code[y] || a != b) r++;
            fresh[x] = r;
        }
        memcpy(code, fresh, n * sizeof(int));
        if (r == n - 1) break;
    }
    free(code), free(second), free(fresh), free(cnt);
}

/* Return the number of different patterns with at least two colours. */
long long two_colour(int m, const char* t, const int* c) {
    long long *key = malloc(m * sizeof(long long)), *names = malloc(m * sizeof(long long));
    int *code = malloc(m * sizeof(int)), *before = calloc(m + 1, sizeof(int)), *rank = malloc(m * sizeof(int));
    int *same = calloc(m, sizeof(int)), *order = malloc(m * sizeof(int));
    int *left = malloc(m * sizeof(int)), *right = malloc(m * sizeof(int)), *common = calloc(m, sizeof(int));
    int kinds = 1;
    for (int i = 0; i < m; i++) names[i] = key[i] = (t[i] - 'a') * 2000000000LL + c[i];
    qsort(names, m, sizeof(long long), by_long);
    for (int i = 1; i < m; i++)
        if (names[i] != names[i - 1]) names[kinds++] = names[i];
    for (int i = 0; i < m; i++) {
        code[i] = (int)((long long*)bsearch(&key[i], names, kinds, sizeof(long long), by_long) - names);
        before[i + 1] = before[i] + c[i];
    }
    int beads = before[m];
    suffix_order(m, code, order);
    for (int i = 0; i < m; i++) rank[order[i]] = i;
    for (int x = 0, k = 0; x < m; x++) {
        if (!rank[x]) {
            k = 0;
            continue;
        }
        int y = order[rank[x] - 1];
        while (x + k < m && y + k < m && code[x + k] == code[y + k]) k++;
        same[x] = before[x + k] - before[x];
        if (x + k < m && y + k < m && t[x + k] == t[y + k]) same[x] += c[x + k] < c[y + k] ? c[x + k] : c[y + k];
        if (k) k--;
    }
    int last[26], low[26] = {0}, done[26] = {0};
    long long now[26] = {0}, answer = 0;
    memset(last, -1, sizeof last);
    for (int i = 0; i < m; i++) left[i] = right[i] = -1;
    for (int i = 0; i < m; i++) {
        int x = order[i];
        for (int ch = 0; ch < 26; ch++)
            if (same[x] < low[ch]) low[ch] = same[x];
        if (!x) continue;
        int ch = t[x - 1] - 'a';
        left[x] = last[ch], common[x] = low[ch];
        if (last[ch] >= 0) right[last[ch]] = x;
        now[ch] += beads - before[x] - common[x];
        last[ch] = x, low[ch] = beads;
    }
    for (int i = 0; i < m - 1; i++) key[i] = (long long)c[i] * m + i;
    qsort(key, m - 1, sizeof(long long), by_long);
    for (int k = 0; k < m - 1; k++) {
        int i = (int)(key[k] % m), ch = t[i] - 'a', x = i + 1;
        answer += now[ch] * (c[i] - done[ch]);
        done[ch] = c[i];
        int a = left[x], b = right[x];
        now[ch] += common[x] - (beads - before[x]);
        if (a >= 0) right[a] = b;
        if (b >= 0) {
            int joined = common[x] < common[b] ? common[x] : common[b];
            now[ch] += common[b] - joined;
            left[b] = a, common[b] = joined;
        }
    }
    free(key), free(names), free(code), free(before), free(rank), free(same), free(order);
    free(left), free(right), free(common);
    return answer;
}

int main(void) {
    static char t[100005];
    static int c[100005];
    int m;
    if (scanf("%d %100004s", &m, t) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d", &c[i]) != 1) return 0;
    printf("%lld\n", two_colour(m, t, c));
    return 0;
}
