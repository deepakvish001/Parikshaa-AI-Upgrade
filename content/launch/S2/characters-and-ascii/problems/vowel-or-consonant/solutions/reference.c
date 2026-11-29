#include <stdio.h>
#include <string.h>

static char s[100005];

/* Turn a capital letter into its small letter first, then compare with the five vowels. */
int is_vowel(char c) {
    if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int is_letter(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
}

int count_vowels(const char *s) {
    int vowels = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (is_vowel(s[i])) vowels++;
    }
    return vowels;
}

int count_consonants(const char *s) {
    int consonants = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (is_letter(s[i]) && !is_vowel(s[i])) consonants++;
    }
    return consonants;
}

int main(void) {
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    printf("%d %d\n", count_vowels(s), count_consonants(s));
    return 0;
}
