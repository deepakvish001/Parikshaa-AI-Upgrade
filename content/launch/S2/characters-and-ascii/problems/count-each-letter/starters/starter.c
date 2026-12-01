#include <stdio.h>
#include <string.h>

static char s[100005];

/* Fill cnt with 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'. */
void count_letters(const char *w, int cnt[26]) {
    for (int i = 0; i < 26; i++) cnt[i] = 0;
    /* TODO: your code here */
}

int main(void) {
    if (scanf("%100004s", s) != 1) return 0;
    int cnt[26];
    count_letters(s, cnt);
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > 0) printf("%c %d\n", 'a' + i, cnt[i]);
    }
    return 0;
}
