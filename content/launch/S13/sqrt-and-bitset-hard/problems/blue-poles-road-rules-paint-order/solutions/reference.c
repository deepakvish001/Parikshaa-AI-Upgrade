#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i joins u[i] and v[i] with rule c[i]. Returns how many k are possible (0 if none) and writes the closest one. */
int blue_poles(int n, int m, const int* u, const int* v, const int* c, int h, int* closest) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* colour = (int*)malloc((n + 1) * sizeof(int));
    int* many = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    int words = (n >> 6) + 1;
    unsigned long long* reach = (unsigned long long*)calloc(words, sizeof(unsigned long long));
    int base = 0, kinds = 0, best = -1, ok = 1;
    for (int i = 0; i <= n; i++) head[i] = colour[i] = -1;
    for (int i = 0; i < m; i++) {
        next[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        next[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    for (int start = 1; start <= n && ok; start++) {
        if (colour[start] >= 0) continue;
        colour[start] = 0;
        group[0] = start;
        int size = 1, ones = 0;
        for (int i = 0; i < size; i++) {
            int a = group[i];
            ones += colour[a];
            for (int e = head[a]; e >= 0; e = next[e]) {
                int b = (e & 1) ? u[e >> 1] : v[e >> 1];
                int want = colour[a] ^ c[e >> 1];
                if (colour[b] < 0) {
                    colour[b] = want;
                    group[size++] = b;
                } else if (colour[b] != want) {
                    ok = 0;
                }
            }
        }
        base += ones < size - ones ? ones : size - ones;
        many[abs(size - 2 * ones)]++;
    }
    reach[0] = 1;
    for (int d = 1; d <= n && ok; d++) {
        int left = many[d];
        if (left > 2) {
            int pairs = (left - 1) / 2;
            many[2 * d] += pairs;
            left -= 2 * pairs;
        }
        int w = d >> 6, b = d & 63;
        while (left-- > 0) {
            for (int i = words - 1; i >= w; i--) {
                unsigned long long x = reach[i - w] << b;
                if (b > 0 && i > w) x |= reach[i - w - 1] >> (64 - b);
                reach[i] |= x;
            }
        }
    }
    for (int k = base; k <= n && ok; k++) {
        int s = k - base;
        if (!(reach[s >> 6] >> (s & 63) & 1)) continue;
        kinds++;
        if (best < 0 || abs(k - h) < abs(best - h)) best = k;
    }
    free(head); free(next); free(colour); free(many); free(group); free(reach);
    *closest = best;
    return kinds;
}

int main(void) {
    int n, m, h;
    if (scanf("%d %d %d", &n, &m, &h) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* c = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        if (scanf("%d %d %d", &u[i], &v[i], &c[i]) != 3) return 0;
    }
    int best;
    int kinds = blue_poles(n, m, u, v, c, h, &best);
    if (kinds == 0) printf("-1\n");
    else printf("%d %d\n", kinds, best);
    free(u); free(v); free(c);
    return 0;
}
