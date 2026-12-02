#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char name[200005];

int main(void) {
    long long have[26], need[26] = {0}, w;
    if (scanf("%200000s", name) != 1) return 0;
    for (int c = 0; c < 26; c++) scanf("%lld", &have[c]);
    scanf("%lld", &w);
    long long L = (long long)strlen(name);
    for (long long i = 0; i < L; i++) need[name[i] - 'a']++;
    long long total = w;
    for (int c = 0; c < 26; c++) total += have[c];
    long long lo = 0, hi = total / L, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2, shortBy = 0;
        for (int c = 0; c < 26; c++)
            if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
        if (shortBy <= w) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    return 0;
}
