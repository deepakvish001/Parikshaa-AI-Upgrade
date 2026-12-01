#include <stdio.h>
#include <stdlib.h>

/* Prices become whole paise straight from the text; the answer can pass 2^31, so long long. */
static long long paise(const char *s) {
    long long whole = 0, frac = 0;
    int i = 0;
    while (s[i] && s[i] != '.') whole = whole * 10 + (s[i++] - '0');
    if (s[i] == '.') {
        i++;
        int digits = 0;
        while (s[i]) frac = frac * 10 + (s[i++] - '0'), digits++;
        if (digits == 1) frac *= 10;
    }
    return whole * 100 + frac;
}

int main(void) {
    const int LIM = 1000000;
    int n;
    char s[32];
    if (scanf("%d %31s", &n, s) != 2) return 0;
    long long target = paise(s);
    int *cnt = calloc(LIM, sizeof(int));
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%31s", s) != 1) return 0;
        long long x = paise(s);
        long long need = target - x;
        if (need > 0 && need < LIM) ans += cnt[need];
        cnt[x]++;
    }
    printf("%lld\n", ans);
    free(cnt);
    return 0;
}
