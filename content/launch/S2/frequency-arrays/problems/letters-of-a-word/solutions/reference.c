#include <stdio.h>

static char word[100005];

/* 26 boxes: box 0 is 'a', box 25 is 'z'. A letter's box is the letter minus 'a'. */
void count_letters(const char *word, int *cnt) {
    for (int k = 0; k < 26; k++) cnt[k] = 0;
    for (int i = 0; word[i] != '\0'; i++) {
        int k = word[i] - 'a';
        cnt[k]++;
    }
}

int main(void) {
    if (scanf("%100004s", word) != 1) return 0;
    int cnt[26];
    count_letters(word, cnt);
    for (int k = 0; k < 26; k++) {
        if (cnt[k] > 0) printf("%c %d\n", 'a' + k, cnt[k]);
    }
    return 0;
}
