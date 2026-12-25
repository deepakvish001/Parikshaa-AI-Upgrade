#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_rate(int n, const int* w, const int* t) {
    int low = 0, high = 1000000;
    while (low < high) {
        int mid = low + (high - low + 1) / 2;
        long long carried = 100LL * w[0] - (long long)mid * t[0];
        long long left = n > 1 ? 0 : carried;
        for (int i = 1; i < n; i++) {
            long long score = 100LL * w[i] - (long long)mid * t[i];
            long long before = carried;
            carried = (carried > left ? carried : left) + score;
            left = before;
        }
        long long best = carried > left ? carried : left;
        if (best >= 0) low = mid;
        else high = mid - 1;
    }
    return low;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int w[100005], t[100005];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", best_rate(n, w, t));
    return 0;
}
