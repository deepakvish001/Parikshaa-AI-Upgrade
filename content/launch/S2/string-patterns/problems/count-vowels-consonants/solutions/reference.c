#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* a, e, i, o, u, small or capital. 'y' is a consonant in this problem. */
int is_vowel(char c) {
    char lower = (char)tolower((unsigned char)c);
    return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

int count_vowels(const char *w) {
    int v = 0;
    for (int i = 0; w[i] != '\0'; i++) {
        if (is_vowel(w[i])) v++;
    }
    return v;
}

int main(void) {
    int t;
    static char w[128];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%127s", w);
        int v = count_vowels(w);
        printf("%d %d\n", v, (int)strlen(w) - v);
    }
    return 0;
}
