#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long rope_triples(int n, const int* a) {
    enum { V = 4096, W = 531441 };
    static long long many[V];
    static int three[V], tags[V], table[W];
    int size = 0;
    for (int i = 0; i < n; i++) many[a[i]]++;
    for (int x = 1; x < V; x++) three[x] = three[x >> 1] * 3 + (x & 1);
    /* table[w]: digit 0 or 2 of w fixes a bit to 0 or 1, digit 1 leaves it free */
    for (int x = 0; x < V; x++) table[2 * three[x]] = (int)many[x];
    for (int step = 1; step < W; step *= 3)
        for (int at = 0; at < W; at += 3 * step)
            for (int i = at; i < at + step; i++) table[i + step] = table[i] + table[i + 2 * step];
    long long total = 0, ones = 0, twos = 0;
    for (int x = 0; x < V; x++) {
        if (many[x] == 0) continue;
        tags[size++] = x;
        total += twos * many[x];
        twos += ones * many[x];
        ones += many[x];
    }
    for (int i = 0; i < size; i++) {
        long long fa = many[tags[i]], flat = 0;
        int code = three[tags[i]];
        for (int j = i + 1; j < size; j++) {
            long long fc = many[tags[j]];
            flat += fc * (table[code + three[tags[j]]] - fa - fc);
        }
        total -= fa * flat;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", rope_triples(n, a));
    free(a);
    return 0;
}
