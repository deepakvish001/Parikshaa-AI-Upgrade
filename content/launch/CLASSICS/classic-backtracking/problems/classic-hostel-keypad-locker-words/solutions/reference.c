#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* KEYS[10] = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

static void spell(const char* digits, int i, char* word, char words[][9], int* total) {
    if (digits[i] == '\0') {
        word[i] = '\0';
        strcpy(words[(*total)++], word);
        return;
    }
    for (const char* p = KEYS[digits[i] - '0']; *p; p++) {
        word[i] = *p;
        spell(digits, i + 1, word, words, total);
    }
}

/* digits holds keys 2 to 9. Writes all words in dictionary order into words and returns how many. */
int keypad_words(const char* digits, char words[][9]) {
    char word[9];
    int total = 0;
    spell(digits, 0, word, words, &total);
    return total;
}

int main(void) {
    static char words[70000][9];
    char digits[16];
    if (scanf("%15s", digits) != 1) return 0;
    int total = keypad_words(digits, words);
    for (int i = 0; i < total; i++) puts(words[i]);
    return 0;
}
