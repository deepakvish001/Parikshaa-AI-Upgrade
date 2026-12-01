#include <stdio.h>
#include <string.h>

/* n <= 5000: shift the array left after each removal, O(n^2) in all. */
static int kids[5000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) kids[i] = i + 1;
    int m = n, idx = 0;
    for (int j = 0; j < n - 1; j++) {
        long long s;
        if (scanf("%lld", &s) != 1) return 0;
        long long r = s % m;
        if (r < 0) r += m;
        idx = (int)((idx + r) % m);
        printf(j ? " %d" : "%d", kids[idx]);
        memmove(kids + idx, kids + idx + 1, sizeof(int) * (size_t)(m - idx - 1));
        m--;
        if (idx == m) idx = 0;
    }
    printf("\n%d\n", kids[0]);
    return 0;
}
