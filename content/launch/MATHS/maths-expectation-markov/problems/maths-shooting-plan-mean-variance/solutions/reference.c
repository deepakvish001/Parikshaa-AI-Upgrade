#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

static long long inverse_of(long long x) {
    long long result = 1, e = P - 2;
    while (e > 0) {
        if (e & 1) result = result * x % P;
        x = x * x % P;
        e >>= 1;
    }
    return result;
}

/* Scene v takes t[v] minutes; follow-up i goes from a[i] to b[i] with weight w[i]. Writes the average and the variance mod P. */
void shoot_stats(int n, int m, const long long* t, const int* a, const int* b, const int* w, long long* average, long long* variance) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(m * sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long* first = (long long*)calloc(n + 1, sizeof(long long));
    long long* second = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[a[i]];
        head[a[i]] = i;
        waiting[b[i]]++;
    }
    int size = 0;
    for (int v = 1; v <= n; v++)
        if (waiting[v] == 0) order[size++] = v;
    for (int i = 0; i < size; i++)
        for (int e = head[order[i]]; e >= 0; e = next[e])
            if (--waiting[b[e]] == 0) order[size++] = b[e];
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long total = 0, mean = 0, square = 0;
        for (int e = head[v]; e >= 0; e = next[e]) {
            total += w[e];
            mean = (mean + w[e] * first[b[e]]) % P;
            square = (square + w[e] * second[b[e]]) % P;
        }
        if (total > 0) {
            long long share = inverse_of(total % P);
            mean = mean * share % P;
            square = square * share % P;
        }
        first[v] = (t[v] + mean) % P;
        second[v] = (t[v] * t[v] + 2 * t[v] * mean + square) % P;
    }
    *average = first[1];
    *variance = (second[1] - first[1] * first[1] % P + P) % P;
    free(head);
    free(next);
    free(waiting);
    free(order);
    free(first);
    free(second);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* t = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &t[i]);
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* w = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    long long average, variance;
    shoot_stats(n, m, t, a, b, w, &average, &variance);
    printf("%lld %lld\n", average, variance);
    free(t);
    free(a);
    free(b);
    free(w);
    return 0;
}
