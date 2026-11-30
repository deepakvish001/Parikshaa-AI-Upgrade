#include <stdio.h>
#include <string.h>

static char buf[200005];

/* 26 boxes, one per letter. Spaces are free, so they are skipped. */
void count_letters(const char *s, int cnt[26]) {
    for (int i = 0; i < 26; i++) cnt[i] = 0;
    for (; *s; s++)
        if (*s >= 'a' && *s <= 'z') cnt[*s - 'a']++;
}

int main(void) {
    int have[26], need[26];
    if (!fgets(buf, sizeof buf, stdin)) return 0;
    count_letters(buf, have);
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int ch;
    while ((ch = getchar()) != '\n' && ch != EOF) {
    } /* eat the rest of the line with t */
    for (int k = 0; k < t; k++) {
        if (!fgets(buf, sizeof buf, stdin)) break;
        count_letters(buf, need);
        long long extra = 0;
        for (int i = 0; i < 26; i++)
            if (need[i] > have[i]) extra += need[i] - have[i];
        if (extra == 0) puts("YES");
        else printf("NO %lld\n", extra);
    }
    return 0;
}
