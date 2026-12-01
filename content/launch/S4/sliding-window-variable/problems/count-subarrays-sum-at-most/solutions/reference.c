#include <stdio.h>

static long long r[100000];

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &r[i]);
    /* The window is r[left..right]; total is its sum. Both total and count need 64 bits. */
    int left = 0;
    long long total = 0, count = 0;
    for (int right = 0; right < n; right++) {
        total += r[right];
        while (total > S) { /* an empty window totals 0 <= S, so this stops */
            total -= r[left];
            left++;
        }
        count += right - left + 1;
    }
    printf("%lld\n", count);
    return 0;
}
