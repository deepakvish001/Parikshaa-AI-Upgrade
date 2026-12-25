#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into out a string of 'L' and 'R' for the weights 1, 3, ..., 2n-1, or "-1". */
void split_weights(int n, long long d, char* out) {
    long long total = (long long)n * n;
    if (llabs(d) > total || (total + d) % 2 != 0) {
        strcpy(out, "-1");
        return;
    }
    long long left = (total + d) / 2;
    if (left == 2 || left == total - 2) {
        strcpy(out, "-1");
        return;
    }
    for (int i = n - 1; i >= 0; i--) {
        long long w = 2LL * i + 1;
        out[i] = 'R';
        if (w <= left && left - w != 2) {
            out[i] = 'L';
            left -= w;
        }
    }
    out[n] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char out[100005];
    while (t--) {
        int n;
        long long d;
        if (scanf("%d %lld", &n, &d) != 2) return 0;
        split_weights(n, d, out);
        puts(out);
    }
    return 0;
}
