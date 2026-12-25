#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_run(long long n) {
    int clean = 0, changed = 0, best = 0;
    for (int place = 0; place < 32; place++) {
        if ((n >> place) & 1) {
            clean++;
            changed++;
        } else {
            changed = clean + 1;
            clean = 0;
        }
        if (changed > best) best = changed;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        if (scanf("%lld", &n) != 1) return 0;
        printf("%d%c", longest_run(n), i + 1 < t ? ' ' : '\n');
    }
    return 0;
}
