#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long low(long long a, long long b) { return a < b ? a : b; }
long long least_steam(long long start, int n, const long long* pos, const long long* loss) {
    static long long total[1005], left[1005], right[1005];
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + loss[i];
    long long whole = total[n];
    int after = 0;
    while (after < n && pos[after] < start) after++;
    int from = after < n && pos[after] == start ? after : after - 1;
    for (int i = 0; i < n; i++) left[i] = right[i] = 1000000000000000000LL;
    for (int i = from; i <= after; i++)
        if (i >= 0 && i < n) left[i] = right[i] = (llabs(pos[i] - start) + 1) * whole;
    for (int size = 2; size <= n; size++) {
        for (int i = 0; i + size <= n; i++) {
            int j = i + size - 1;
            long long rest = whole - (total[j + 1] - total[i + 1]);
            long long nl = low(left[i + 1] + (pos[i + 1] - pos[i] + 1) * rest, right[i + 1] + (pos[j] - pos[i] + 1) * rest);
            rest = whole - (total[j] - total[i]);
            long long nr = low(right[i] + (pos[j] - pos[j - 1] + 1) * rest, left[i] + (pos[j] - pos[i] + 1) * rest);
            left[i] = nl;
            right[i] = nr;
        }
    }
    return low(left[0], right[0]);
}

int main(void) {
    int n;
    long long start;
    static long long pos[1000], loss[1000];
    if (scanf("%d %lld", &n, &start) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &pos[i], &loss[i]);
    printf("%lld\n", least_steam(start, n, pos, loss));
    return 0;
}
