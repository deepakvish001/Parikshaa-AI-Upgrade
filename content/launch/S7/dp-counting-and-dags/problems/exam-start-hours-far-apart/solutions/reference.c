#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* paper i may start from lo[i] to hi[i]; neighbours differ by at least g. Returns the count mod 1000000007. */
int count_timetables(int n, int h, int g, const int* lo, const int* hi) {
    const long long mod = 1000000007;
    long long* prev = (long long*)calloc(h + 1, sizeof(long long));
    long long* cur = (long long*)calloc(h + 1, sizeof(long long));
    long long* pre = (long long*)calloc(h + 1, sizeof(long long));
    for (int x = lo[0]; x <= hi[0]; x++) prev[x] = 1;
    for (int i = 1; i < n; i++) {
        for (int x = 1; x <= h; x++) pre[x] = (pre[x - 1] + prev[x]) % mod;
        for (int x = 0; x <= h; x++) cur[x] = 0;
        for (int x = lo[i]; x <= hi[i]; x++) {
            long long near = 0;
            if (g > 0) {
                int right = x + g - 1 < h ? x + g - 1 : h;
                int left = x - g > 0 ? x - g : 0;
                near = pre[right] - pre[left];
            }
            cur[x] = ((pre[h] - near) % mod + mod) % mod;
        }
        long long* swap = prev;
        prev = cur;
        cur = swap;
    }
    long long total = 0;
    for (int x = 1; x <= h; x++) total = (total + prev[x]) % mod;
    free(prev);
    free(cur);
    free(pre);
    return (int)total;
}

int main(void) {
    int n, h, g;
    if (scanf("%d %d %d", &n, &h, &g) != 3) return 0;
    int lo[1005], hi[1005];
    for (int i = 0; i < n; i++) scanf("%d %d", &lo[i], &hi[i]);
    printf("%d\n", count_timetables(n, h, g, lo, hi));
    return 0;
}
