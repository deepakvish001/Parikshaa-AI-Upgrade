#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long widest_common(int x, const long long* a, int y, const long long* b) {
    long long basis[60] = {0}, part_of[60] = {0}, shared[60] = {0};
    for (int i = 0; i < x + y; i++) {
        long long v = i < x ? a[i] : b[i - x];
        long long part = i < x ? v : 0;
        while (v) {
            int top = 63 - __builtin_clzll(v);
            if (!basis[top]) {
                basis[top] = v;
                part_of[top] = part;
                break;
            }
            v ^= basis[top];
            part ^= part_of[top];
        }
        if (v) continue;
        while (part) {
            int top = 63 - __builtin_clzll(part);
            if (!shared[top]) {
                shared[top] = part;
                break;
            }
            part ^= shared[top];
        }
    }
    long long best = 0;
    for (int top = 59; top >= 0; top--)
        if ((best ^ shared[top]) > best) best ^= shared[top];
    return best;
}

int main(void) {
    static long long a[40000], b[40000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int x, y;
        scanf("%d %d", &x, &y);
        for (int i = 0; i < x; i++) scanf("%lld", &a[i]);
        for (int i = 0; i < y; i++) scanf("%lld", &b[i]);
        printf("%lld\n", widest_common(x, a, y, b));
    }
    return 0;
}
