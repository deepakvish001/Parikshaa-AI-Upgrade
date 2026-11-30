#include <stdio.h>

static char word[100005];

/* Fill cnt with 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'. */
void count_letters(const char *word, int *cnt) {
    for (int k = 0; k < 26; k++) cnt[k] = 0;
    /* TODO: your code here */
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
