#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const long long DAY = 24 * 60; /* 1440 minutes in a day */
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 16);
    size_t olen = 0;
    while (t--) {
        int hh, mm;
        long long d;
        if (scanf("%d:%d %lld", &hh, &mm, &d) != 3) break;
        long long now = hh * 60 + mm;
        long long r = ((now + d) % DAY + DAY) % DAY; /* C's % can be negative */
        olen += (size_t)sprintf(out + olen, "%02lld:%02lld\n", r / 60, r % 60);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
