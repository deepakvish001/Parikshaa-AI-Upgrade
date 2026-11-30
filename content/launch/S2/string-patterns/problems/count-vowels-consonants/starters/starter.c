#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* Return 1 if the letter c is a, e, i, o or u, small or capital, else 0. */
int is_vowel(char c) {
    /* TODO: your code here */
    return 0;
}

/* Return how many letters of w are vowels. Tip: use is_vowel. */
int count_vowels(const char *w) {
    /* TODO: your code here */
    return 0;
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
