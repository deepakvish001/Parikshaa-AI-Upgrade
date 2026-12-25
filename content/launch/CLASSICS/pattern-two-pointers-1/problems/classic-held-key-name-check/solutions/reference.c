#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int could_be_typed(const char* word, const char* typed) {
    int n = (int)strlen(word), m = (int)strlen(typed), i = 0;
    for (int j = 0; j < m; j++) {
        if (i < n && typed[j] == word[i]) {
            i++;
        } else if (j == 0 || typed[j] != typed[j - 1]) {
            return 0;
        }
    }
    return i == n;
}

static char word_text[100005];
static char typed_text[100005];

int main(void) {
    if (scanf("%100000s %100000s", word_text, typed_text) != 2) return 0;
    puts(could_be_typed(word_text, typed_text) ? "YES" : "NO");
    return 0;
}
