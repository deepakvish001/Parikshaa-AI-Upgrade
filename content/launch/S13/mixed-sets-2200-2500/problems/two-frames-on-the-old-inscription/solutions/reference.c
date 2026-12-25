#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int* rnk;
    int* table[20];
} Starts;

static int by_key(const void* s, const void* t) {
    long long a = *(const long long*)s, b = *(const long long*)t;
    return a < b ? -1 : a > b;
}

static Starts sorted_starts(const char* s, int n) {
    Starts out;
    memset(&out, 0, sizeof out);
    int* rnk = out.rnk = (int*)malloc(n * sizeof(int));
    long long base = (n > 26 ? n : 26) + 1;
    for (int i = 0; i < n; i++) rnk[i] = s[i] - 'a';
    long long* keys = (long long*)malloc(n * sizeof(long long));
    for (int k = 1, r = 0; r < n - 1; k *= 2) {
        for (int i = 0; i < n; i++) keys[i] = (rnk[i] * base + (i + k < n ? rnk[i + k] + 1 : 0)) * n + i;
        qsort(keys, n, sizeof(long long), by_key);
        r = -1;
        long long last = -1;
        for (int i = 0; i < n; i++) {
            if (keys[i] / n != last) last = keys[i] / n, r++;
            rnk[keys[i] % n] = r;
        }
    }
    free(keys);
    int size = n > 1 ? n - 1 : 1;
    int* order = (int*)malloc(n * sizeof(int));
    int* common = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) order[rnk[i]] = i;
    for (int i = 0, h = 0; i < n; i++) {
        if (rnk[i] == n - 1) {
            h = 0;
            continue;
        }
        int j = order[rnk[i] + 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        common[rnk[i]] = h;
        if (h) h--;
    }
    free(order);
    out.table[0] = common;
    for (int t = 0, step = 1; 2 * step <= size; t++, step *= 2) {
        int many = size - 2 * step + 1;
        out.table[t + 1] = (int*)malloc(many * sizeof(int));
        for (int i = 0; i < many; i++) {
            int u = out.table[t][i], v = out.table[t][i + step];
            out.table[t + 1][i] = u < v ? u : v;
        }
    }
    return out;
}

static int same(const Starts* p, int i, int j) {
    int a = p->rnk[i], b = p->rnk[j];
    if (a > b) {
        int t = a;
        a = b;
        b = t;
    }
    int h = 31 - __builtin_clz(b - a);
    int u = p->table[h][a], v = p->table[h][b - (1 << h)];
    return u < v ? u : v;
}

long long frame_pairs(const char* s) {
    int n = (int)strlen(s);
    if (n == 1) return 0;
    char* turned = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) turned[i] = s[n - 1 - i];
    turned[n] = 0;
    Starts front = sorted_starts(s, n), back = sorted_starts(turned, n);
    long long ways = 0, now = 0;
    long long* sizes = (long long*)malloc(n * sizeof(long long));
    long long* times = (long long*)malloc(n * sizeof(long long));
    int top = 0;
    for (int i = 0; i < n - 1; i++) {
        long long size = front.table[0][i], many = 1;
        while (top > 0 && sizes[top - 1] >= size) {
            top--;
            now -= sizes[top] * times[top];
            many += times[top];
        }
        sizes[top] = size;
        times[top++] = many;
        now += size * many;
        ways += now;
    }
    for (int d = 1; d <= (n - 1) / 2; d++) {
        int p = 0;
        while (p + d < n) {
            if (s[p] != s[p + d]) {
                p += d;
                continue;
            }
            long long ahead = same(&front, p, p + d), run = ahead;
            if (p > 0) run += same(&back, n - p, n - p - d);
            if (run > d) ways -= (run - d) * (run - d + 1) / 2;
            p = (int)((p + ahead) / d + 1) * d;
        }
    }
    free(sizes);
    free(times);
    free(turned);
    return ways;
}

int main(void) {
    static char s[80005];
    if (scanf("%80004s", s) != 1) return 0;
    printf("%lld\n", frame_pairs(s));
    return 0;
}
