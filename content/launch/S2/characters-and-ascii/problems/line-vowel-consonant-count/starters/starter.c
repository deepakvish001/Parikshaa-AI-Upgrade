#include <stdio.h>
#include <string.h>

static char s[100005];

/* Return 1 if c is a, e, i, o or u, small or capital, else 0. */
int is_vowel(char c) {
    /* TODO: your code here */
    return 0;
}

/* Return how many characters of s are vowels. */
int count_vowels(const char *s) {
    /* TODO: your code here */
    return 0;
}

/* Return how many characters of s are letters but not vowels. */
int count_consonants(const char *s) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    printf("%d %d\n", count_vowels(s), count_consonants(s));
    return 0;
}
