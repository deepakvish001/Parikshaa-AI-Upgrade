#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void common_prefix(const char* s, int n, int* z) {
    int left = 0, right = 0;
    z[0] = n;
    for (int i = 1; i < n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
}

static int span(int low1, int low2, int high1, int high2) {
    int low = low1 > low2 ? low1 : low2, high = high1 < high2 ? high1 : high2;
    return high >= low ? high - low + 1 : 0;
}

long long count_cuts(const char* s, int n) {
    static int front[100005], back[100005], sign[100005];
    static char turned[100005];
    for (int i = 0; i < n; i++) turned[i] = s[n - 1 - i];
    common_prefix(s, n, front);
    common_prefix(turned, n, back);
    sign[1] = 1;
    for (int d = 1; 2 * d <= n; d++)
        if (sign[d] != 0)
            for (int x = 2 * d; x <= n; x += d) sign[x] -= sign[d];
    long long total = 0;
    for (int k = 1; 2 * k < n; k++) {
        int a = k + front[k], b = k + back[k], head = front[n - k], tail = back[n - k];
        int most = a + b < n - 1 ? a + b : n - 1;
        for (int m = 2; m <= most / k; m++) {
            int size = m * k, cuts = 0;
            if (head >= k) cuts += span(k, size - b, size - k, a);
            cuts += span(0, size - b, k - 1, head);
            cuts += span(0, size - a, k - 1, tail);
            total -= (long long)sign[m] * cuts;
        }
    }
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100000s", s) != 1) return 0;
    printf("%lld\n", count_cuts(s, (int)strlen(s)));
    return 0;
}
