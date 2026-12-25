#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* g_key;

static int by_key(const void* a, const void* b) {
    long long x = g_key[*(const int*)a], y = g_key[*(const int*)b];
    return x < y ? -1 : x > y;
}

typedef struct {
    int depth, size, cap;
    int* a;
} Group;

static int lower(const int* a, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void add(Group* g, int x) {
    if (g->size == g->cap) {
        g->cap = g->cap ? g->cap * 2 : 2;
        g->a = (int*)realloc(g->a, g->cap * sizeof(int));
    }
    int at = lower(g->a, g->size, x);
    memmove(g->a + at + 1, g->a + at, (g->size - at) * sizeof(int));
    g->a[at] = x;
    g->size++;
}

static Group join(Group a, Group b) {
    if (a.size < b.size) {
        Group t = a;
        a = b;
        b = t;
    }
    for (int i = 0; i < b.size; i++) add(&a, b.a[i]);
    free(b.a);
    return a;
}

/* Returns the number of different substrings that have three copies with no shared letter. */
long long count_phrases(const char* s) {
    int n = (int)strlen(s);
    int* sa = (int*)malloc(n * sizeof(int));
    int* rk = (int*)malloc(n * sizeof(int));
    int* lcp = (int*)calloc(n + 1, sizeof(int));
    long long* key = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        sa[i] = i;
        rk[i] = s[i];
    }
    g_key = key;
    for (int step = 1;; step *= 2) {
        for (int i = 0; i < n; i++) key[i] = rk[i] * 1000000LL + (i + step < n ? rk[i + step] + 1 : 0);
        qsort(sa, n, sizeof(int), by_key);
        rk[sa[0]] = 0;
        for (int i = 1; i < n; i++) rk[sa[i]] = rk[sa[i - 1]] + (key[sa[i - 1]] != key[sa[i]]);
        if (rk[sa[n - 1]] == n - 1) break;
    }
    for (int i = 0, h = 0; i < n; i++) {
        if (rk[i] == 0) {
            h = 0;
            continue;
        }
        int j = sa[rk[i] - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rk[i]] = h;
        if (h) h--;
    }
    long long total = 0;
    Group* st = (Group*)calloc(n + 2, sizeof(Group));
    int top = 0;
    for (int i = 1; i <= n; i++) {
        int h = lcp[i];
        Group cur = {0, 0, 0, NULL};
        add(&cur, sa[i - 1]);
        while (st[top].depth > h) {
            int depth = st[top].depth;
            Group pos = join(st[top--], cur);
            int above = h > st[top].depth ? h : st[top].depth;
            int low = above, high = pos.size >= 3 ? depth : above;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                int second = lower(pos.a, pos.size, pos.a[0] + mid);
                if (second < pos.size && pos.a[second] + mid <= pos.a[pos.size - 1]) low = mid;
                else high = mid - 1;
            }
            total += low - above;
            cur = pos;
        }
        if (st[top].depth == h) {
            st[top] = join(st[top], cur);
            st[top].depth = h;
        } else {
            cur.depth = h;
            st[++top] = cur;
        }
    }
    return total;
}

int main(void) {
    static char s[50005];
    if (scanf("%50000s", s) != 1) return 0;
    printf("%lld\n", count_phrases(s));
    return 0;
}
