#include <stdio.h>

static char s[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200004s", &n, &k, s) != 3) return 0;
    const char *pat = "AJP";
    int best = k;
    /* child i (0-based) faces pat[(i + o) % 3] */
    for (int o = 0; o < 3; o++) {
        int cnt = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] != pat[(i + o) % 3]) cnt++;
            if (i >= k && s[i - k] != pat[(i - k + o) % 3]) cnt--;
            if (i >= k - 1 && cnt < best) best = cnt;
        }
    }
    printf("%d\n", best);
    return 0;
}
