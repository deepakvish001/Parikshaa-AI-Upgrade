#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Stalls are 1..n. Writes score, i, j into out; returns 0 if no pair is allowed. */
int best_pair(int n, int g, long long c, const long long* rating, const int* kind, long long* out) {
    long long top = 0, other = 0;
    int topKind = 0, topAt = 0, otherAt = 0, found = 0;
    for (int j = g + 1; j <= n; j++) {
        int i = j - g;
        long long key = rating[i] + c * i;
        if (kind[i] == topKind) {
            if (key > top) { top = key; topAt = i; }
        } else if (topAt == 0 || key > top) {
            other = top; otherAt = topAt;
            top = key; topKind = kind[i]; topAt = i;
        } else if (otherAt == 0 || key > other) {
            other = key; otherAt = i;
        }
        long long left = kind[j] != topKind ? top : other;
        int at = kind[j] != topKind ? topAt : otherAt;
        if (at) {
            long long score = left + rating[j] - c * j;
            if (!found || score > out[0]) {
                out[0] = score; out[1] = at; out[2] = j;
                found = 1;
            }
        }
    }
    return found;
}

int main(void) {
    int n, g;
    long long c;
    if (scanf("%d %d %lld", &n, &g, &c) != 3) return 0;
    long long* rating = (long long*)calloc(n + 1, sizeof(long long));
    int* kind = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &rating[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &kind[i]);
    long long out[3];
    if (best_pair(n, g, c, rating, kind, out)) printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    else printf("NONE\n");
    return 0;
}
