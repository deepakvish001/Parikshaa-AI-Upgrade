#include <limits.h>

long long fewest_laddoos(const int* a, const int* b, int n, int k) {
    static long long best[505], nw[505];
    for (int r = 0; r < k; r++) best[r] = LLONG_MAX;
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int r = 0; r < k; r++) nw[r] = LLONG_MAX;
        for (int t = 0; t < 2; t++) {
            int tray = t ? b[i] : a[i];
            int shift = tray % k;
            for (int r = 0; r < k; r++) {
                if (best[r] == LLONG_MAX) continue;
                int s = (r + shift) % k;
                if (best[r] + tray < nw[s]) nw[s] = best[r] + tray;
            }
        }
        for (int r = 0; r < k; r++) best[r] = nw[r];
    }
    return best[0] == LLONG_MAX ? -1 : best[0];
}

int main(void) {
    int n, k;
    static int a[1005], b[1005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", fewest_laddoos(a, b, n, k));
    return 0;
}
