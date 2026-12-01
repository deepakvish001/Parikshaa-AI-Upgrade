#include <stdio.h>
#include <string.h>

static char s[100005];

/* 26 boxes: box 0 for 'a', box 25 for 'z'. The letter itself tells the box. */
void count_letters(const char *w, int cnt[26]) {
    for (int i = 0; i < 26; i++) cnt[i] = 0;
    for (int i = 0; w[i] != '\0'; i++) cnt[w[i] - 'a']++;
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
