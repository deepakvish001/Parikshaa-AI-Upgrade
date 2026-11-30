#include <stdio.h>
#include <string.h>

static char tweet[200005];
static char kept[200005];

int is_vowel(char c) {
    return strchr("aeiouAEIOU", c) != NULL && c != '\0';
}

int main(void) {
    if (!fgets(tweet, sizeof tweet, stdin)) return 0;
    tweet[strcspn(tweet, "\r\n")] = '\0';
    /* Keep every character that is not a vowel, in order, and count the vowels. */
    long removed = 0;
    int len = 0;
    for (int i = 0; tweet[i] != '\0'; i++) {
        if (is_vowel(tweet[i])) removed++;
        else kept[len++] = tweet[i];
    }
    kept[len] = '\0';
    printf("%s\n%ld\n", kept, removed);
    return 0;
}
