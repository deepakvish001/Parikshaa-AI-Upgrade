#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* returns the smallest rent (or -1) and writes the first position (or 0) */
long long cheapest_stretch(const char* s, const char* t, const int* cost, int* first) {
    int n = strlen(s), m = strlen(t);
    int start[60];
    for (int j = 0; j <= m; j++) start[j] = -1;
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + cost[i];
    long long best = -1;
    *first = 0;
    for (int i = 0; i < n; i++) {
        start[0] = i;
        for (int j = m; j >= 1; j--)
            if (t[j - 1] == s[i]) start[j] = start[j - 1];
        if (s[i] == t[m - 1] && start[m] >= 0) {
            long long rent = before[i + 1] - before[start[m]];
            if (best < 0 || rent < best) {
                best = rent;
                *first = start[m] + 1;
            }
        }
    }
    free(before);
    return best;
}

int main(void) {
    static char s[100005], t[60];
    static int cost[100005];
    if (scanf("%100004s %59s", s, t) != 2) return 0;
    int n = strlen(s);
    for (int i = 0; i < n; i++) scanf("%d", &cost[i]);
    int first;
    long long rent = cheapest_stretch(s, t, cost, &first);
    printf("%lld %d\n", rent, first);
    return 0;
}
