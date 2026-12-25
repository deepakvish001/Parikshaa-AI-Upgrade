#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pair j: a[j] goes live before b[j]. */
int release_day(int n, const long long* cap, const long long* hours, int m, const int* a, const int* b) {
    int need[20] = {0};
    for (int j = 0; j < m; j++) need[b[j] - 1] |= 1 << (a[j] - 1);
    int* days = (int*)malloc(sizeof(int) << n);
    long long* spent = (long long*)calloc(1 << n, sizeof(long long));
    for (int mask = 0; mask < (1 << n); mask++) days[mask] = 1000000000;
    days[0] = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        int day = days[mask];
        long long used = spent[mask];
        if (day == 1000000000) continue;
        for (int i = 0; i < n; i++) {
            if ((mask >> i & 1) || (need[i] & mask) != need[i]) continue;
            int d = day;
            long long u = used + hours[i];
            if (u > cap[day % 7]) {
                d = day + 1;
                while (cap[d % 7] < hours[i]) d++;
                u = hours[i];
            }
            int next = mask | (1 << i);
            if (d < days[next] || (d == days[next] && u < spent[next])) { days[next] = d; spent[next] = u; }
        }
    }
    int answer = days[(1 << n) - 1] + 1;
    free(days);
    free(spent);
    return answer;
}

int main(void) {
    int n, m, a[200], b[200];
    long long cap[7], hours[20];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < 7; i++) scanf("%lld", &cap[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &hours[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    printf("%d\n", release_day(n, cap, hours, m, a, b));
    return 0;
}
