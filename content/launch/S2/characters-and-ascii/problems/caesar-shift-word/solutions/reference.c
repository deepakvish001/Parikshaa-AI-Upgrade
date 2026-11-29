#include <stdio.h>
#include <string.h>

static char s[100005], res[100005];

/* Write into res the word s with every letter moved k places forward. */
void shift_word(const char *s, int k, char *res) {
    int shift = k % 26;
    int n = (int)strlen(s);
    for (int i = 0; i < n; i++) {
        int pos = s[i] - 'a';
        res[i] = (char)('a' + (pos + shift) % 26);
    }
    res[n] = '\0';
}

int main(void) {
    int k;
    if (scanf("%100000s %d", s, &k) != 2) return 0;
    shift_word(s, k, res);
    printf("%s\n", res);
    return 0;
}
