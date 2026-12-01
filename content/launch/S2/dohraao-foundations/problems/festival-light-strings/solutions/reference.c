#include <stdio.h>
#include <string.h>

static char s[100005];
static char kept[100005];

/* Keep the first bulb of every run of one colour; every other bulb of the run is removed. */
static int make_pretty(const char *str, char *out) {
    int removed = 0, len = 0;
    for (int i = 0; str[i] != '\0'; i++) {
        if (i > 0 && str[i] == str[i - 1]) {
            removed++;
        } else {
            out[len++] = str[i];
        }
    }
    out[len] = '\0';
    return removed;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100000s", s);
        int removed = make_pretty(s, kept);
        printf("%d %s\n", removed, kept);
    }
    return 0;
}
