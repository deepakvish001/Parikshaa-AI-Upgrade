#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of fixable stretches. */
long long count_stretches(const char* s, const char* t) {
    long long seen[4] = {1, 0, 0, 0};
    long long total = 0;
    int state = 0;
    for (int i = 0; s[i]; i++) {
        if (s[i] != t[i]) state ^= 1 << (i % 3);
        int key = state < (state ^ 7) ? state : state ^ 7;
        total += seen[key];
        seen[key]++;
    }
    return total;
}

int main(void) {
    static char s[200005], t[200005];
    int n;
    if (scanf("%d %200004s %200004s", &n, s, t) != 3) return 0;
    printf("%lld\n", count_stretches(s, t));
    return 0;
}
