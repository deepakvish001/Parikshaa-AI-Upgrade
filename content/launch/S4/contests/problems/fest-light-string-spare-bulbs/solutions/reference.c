#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the word that remains into kept, ending with a zero byte. */
void kept_bulbs(const char* s, char* kept) {
    int n = (int)strlen(s);
    int first[26], last[26];
    for (int c = 0; c < 26; c++) first[c] = last[c] = -1;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (first[c] < 0) first[c] = i;
        last[c] = i;
    }
    int size = 0;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (first[c] == i || last[c] == i) kept[size++] = s[i];
    }
    kept[size] = 0;
}

static char word[200005], answer[200005];

int main(void) {
    if (scanf("%200000s", word) != 1) return 0;
    kept_bulbs(word, answer);
    printf("%s\n", answer);
    return 0;
}
