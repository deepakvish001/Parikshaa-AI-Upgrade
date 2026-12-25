#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fixes_within(const char* a, const char* b, int k) {
    int n = strlen(a), m = strlen(b);
    if (abs(n - m) > k) return -1;
    int off = k + 1;
    int far[205], fresh[205];
    for (int i = 0; i < 205; i++) far[i] = -1000000000;
    for (int e = 0; e <= k; e++) {
        memcpy(fresh, far, sizeof(far));
        for (int d = -e; d <= e; d++) {
            int x = d + off;
            int i = 0;
            if (e > 0) {
                i = far[x] + 1;
                if (far[x - 1] + 1 > i) i = far[x - 1] + 1;
                if (far[x + 1] > i) i = far[x + 1];
            }
            if (i > n) i = n;
            if (i > m + d) i = m + d;
            if (i < 0 || i - d < 0) continue;
            while (i < n && i - d < m && a[i] == b[i - d]) i++;
            fresh[x] = i;
        }
        memcpy(far, fresh, sizeof(far));
        if (far[n - m + off] >= n) return e;
    }
    return -1;
}

static char first[100005], second[100005];

int main(void) {
    int k;
    if (scanf("%100004s %100004s %d", first, second, &k) != 3) return 0;
    printf("%d\n", fixes_within(first, second, k));
    return 0;
}
