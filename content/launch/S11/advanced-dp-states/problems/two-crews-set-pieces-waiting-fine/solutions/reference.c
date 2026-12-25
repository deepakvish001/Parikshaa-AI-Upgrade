#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* piece i takes t[i] hours (twice that for trainees) and fines w[i] per hour. Returns the smallest total. */
long long least_fine(int n, const int* t, const int* w) {
    int order[200];
    for (int i = 0; i < n; i++) {
        int j = i;
        while (j > 0 && t[i] * w[order[j - 1]] < t[order[j - 1]] * w[i]) {
            order[j] = order[j - 1];
            j--;
        }
        order[j] = i;
    }
    static long long best[10001];
    long long big = 1LL << 60;
    best[0] = 0;
    int total = 0;
    for (int k = 0; k < n; k++) {
        int d = t[order[k]], c = w[order[k]];
        for (int a = total + 1; a <= total + d; a++) best[a] = big;
        /* from high to low, so best[a] is still old when it is read */
        for (int a = total; a >= 0; a--) {
            long long v = best[a];
            if (v == big) continue;
            long long senior = v + 1LL * c * (a + d);
            if (senior < best[a + d]) best[a + d] = senior;
            best[a] = v + 2LL * c * (total - a + d);
        }
        total += d;
    }
    long long answer = big;
    for (int a = 0; a <= total; a++)
        if (best[a] < answer) answer = best[a];
    return answer;
}

int main(void) {
    int n, t[200], w[200];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &w[i]);
    printf("%lld\n", least_fine(n, t, w));
    return 0;
}
