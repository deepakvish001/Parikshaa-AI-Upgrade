#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns m. Writes each code's length into size[] and its nights, code after code, into nights[]. */
int night_signals(int n, int k, int* size, int* nights) {
    int m = 0;
    while (1) {
        m++;
        long long need = n, cost = 0, many = 1;
        for (int w = 1; w <= m && need; w++) {
            many = many * (m - w + 1) / w;
            long long take = many < need ? many : need;
            need -= take;
            cost += take * w;
        }
        if (!need && cost <= (long long)m * k) break;
    }
    long long left = n, many = 1;
    int q = 0, at = 0;
    for (int w = 1; left; w++) {
        many = many * (m - w + 1) / w;
        int r = (int)(many < left ? many : left);
        left -= r;
        if (w == m) {
            for (int d = 0; d < m; d++) nights[at++] = d + 1;
            size[q++] = m;
            continue;
        }
        int* base = (int*)malloc(sizeof(int) * w);
        int* turned = (int*)malloc(sizeof(int) * w);
        for (int j = 0; j < w; j++) base[j] = j;
        while (r) {
            int i = w - 1;
            while (i > 0 && base[i] == m - w + i) i--;
            if (i == 0) break;
            base[i]++;
            for (int j = i + 1; j < w; j++) base[j] = base[j - 1] + 1;
            int length = m, smallest = 1;
            for (int first = 1; first < w; first++) {
                for (int j = 0; j < w; j++) turned[j] = (base[(first + j) % w] - base[first] + m) % m;
                int order = 0;
                for (int j = 0; j < w && !order; j++)
                    if (turned[j] != base[j]) order = turned[j] < base[j] ? -1 : 1;
                if (order < 0) {
                    smallest = 0;
                    break;
                }
                if (order == 0) {
                    length = base[first];
                    break;
                }
            }
            if (!smallest) continue;
            if (length > r) break;
            for (int t = 0; t < length; t++) {
                for (int j = 0; j < w; j++) nights[at++] = (base[j] + t) % m + 1;
                size[q++] = w;
            }
            r -= length;
        }
        int a = m, b = w;
        while (b) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        for (int j = 0; j < r; j++) {
            int t = (int)(((long long)j * w + j / (m / a)) % m);
            for (int d = 0; d < w; d++) nights[at++] = (t + d) % m + 1;
            size[q++] = w;
        }
        free(base);
        free(turned);
    }
    return m;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        int* size = (int*)malloc(sizeof(int) * n);
        int* nights = (int*)malloc(sizeof(int) * (20 * n + 40));
        int m = night_signals(n, k, size, nights);
        printf("%d\n", m);
        for (int i = 0, at = 0; i < n; i++) {
            printf("%d", size[i]);
            for (int j = 0; j < size[i]; j++) printf(" %d", nights[at++]);
            printf("\n");
        }
        free(size);
        free(nights);
    }
    return 0;
}
