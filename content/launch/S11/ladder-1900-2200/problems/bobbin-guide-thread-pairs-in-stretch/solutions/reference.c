#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? 1 : -(x > y);
}

/* h[1..n] are the heights, question k is (l[k], r[k]). Write one count a question. */
void guide_pairs(int n, const int* h, int q, const int* l, const int* r, int* answer) {
    static int head[50005], next_edge[100005], to[100005], st[50005], tree[50005];
    static long long by[30005];
    int size = 0, used = 0;
    for (int j = 1; j <= n; j++) {
        while (size > 0 && h[st[size - 1]] < h[j]) {
            int i = st[--size];
            to[++used] = j;
            next_edge[used] = head[i];
            head[i] = used;
        }
        if (size > 0) {
            int i = st[size - 1];
            to[++used] = j;
            next_edge[used] = head[i];
            head[i] = used;
            if (h[i] == h[j]) size--;
        }
        st[size++] = j;
    }
    for (int k = 0; k < q; k++) by[k] = l[k] * 100000LL + k;
    qsort(by, q, sizeof(long long), by_key);
    int next_left = n;
    for (int at = 0; at < q; at++) {
        int k = (int)(by[at] % 100000);
        while (next_left >= l[k]) {
            for (int e = head[next_left]; e > 0; e = next_edge[e])
                for (int j = to[e]; j <= n; j += j & -j) tree[j]++;
            next_left--;
        }
        int total = 0;
        for (int i = r[k]; i > 0; i &= i - 1) total += tree[i];
        answer[k] = total;
    }
}

int main(void) {
    static int h[50005], l[30005], r[30005], answer[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &h[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    guide_pairs(n, h, q, l, r, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
