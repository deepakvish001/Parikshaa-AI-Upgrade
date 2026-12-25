#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long x, long long y) {
    while (y) { long long t = x % y; x = y; y = t; }
    return x;
}

int longest_block(int n, const int *p, long long limit) {
    long long values[64], fresh[64];
    int starts[64], freshStarts[64];
    int size = 0, best = 0;
    for (int r = 0; r < n; r++) {
        long long x = p[r];
        int count = 0;
        if (x <= limit) {
            fresh[0] = x;
            freshStarts[0] = r;
            count = 1;
        }
        for (int i = 0; i < size; i++) {
            long long value = values[i];
            long long factor = x / common(value, x);
            if (value > limit / factor) continue;
            value *= factor;
            if (count > 0 && fresh[count - 1] == value) freshStarts[count - 1] = starts[i];
            else {
                fresh[count] = value;
                freshStarts[count] = starts[i];
                count++;
            }
        }
        for (int i = 0; i < count; i++) {
            values[i] = fresh[i];
            starts[i] = freshStarts[i];
        }
        size = count;
        if (size > 0 && r - starts[size - 1] + 1 > best) best = r - starts[size - 1] + 1;
    }
    return best;
}

int main(void) {
    static int p[50005];
    int n;
    long long limit;
    if (scanf("%d %lld", &n, &limit) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &p[i]) != 1) return 0;
    printf("%d\n", longest_block(n, p, limit));
    return 0;
}
