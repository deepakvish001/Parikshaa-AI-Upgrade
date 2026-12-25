#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the order into out and returns its length, or returns 0 when no order works. */
int build_queue(int n, long long s, int* out) {
    long long low = 1LL * n * (n + 1) / 2;
    if (s < low || s > 1LL * n * n) return 0;
    long long extra = s - low;
    for (int i = 0; i < n; i++) out[i] = i + 1;
    if (extra == 0) return n;
    long long width = 2;
    while (width * (width - 1) / 2 < extra) width++;
    int start = (int)(n - width + 1);
    int first = (int)(start + extra - (width - 1) * (width - 2) / 2);
    int at = start - 1;
    out[at++] = first;
    if (first != n) out[at++] = n;
    for (int t = start; t < n; t++)
        if (t != first) out[at++] = t;
    return n;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    int* out = (int*)malloc(n * sizeof(int));
    int length = build_queue(n, s, out);
    if (length == 0) printf("-1");
    for (int i = 0; i < length; i++) printf(i ? " %d" : "%d", out[i]);
    printf("\n");
    return 0;
}
