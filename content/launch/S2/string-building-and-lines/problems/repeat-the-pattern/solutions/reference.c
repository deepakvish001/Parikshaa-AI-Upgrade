#include <stdio.h>
#include <string.h>

static char r[1 << 20];

/* k copies of w, with '-' before every copy except the first. */
void repeat_pattern(const char *w, int k, char *res) {
    int len = 0, m = (int)strlen(w);
    for (int j = 0; j < k; j++) {
        if (j > 0) res[len++] = '-';
        memcpy(res + len, w, m);
        len += m;
    }
    res[len] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char w[32];
    while (t--) {
        int k;
        scanf("%31s %d", w, &k);
        repeat_pattern(w, k, r);
        fputs(r, stdout);
        putchar('\n');
    }
    return 0;
}
