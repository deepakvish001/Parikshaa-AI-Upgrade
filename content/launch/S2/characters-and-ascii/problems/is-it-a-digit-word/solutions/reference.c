#include <stdio.h>
#include <string.h>

int is_digit_char(char c) {
    return c >= '0' && c <= '9';
}

/* Both groups are letters: 'a'..'z' and 'A'..'Z'. */
int is_letter_char(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
}

/* Count both kinds over the WHOLE word, then decide. */
const char *kind_of(const char *w) {
    int digits = 0, letters = 0;
    int n = (int)strlen(w);
    for (int i = 0; i < n; i++) {
        if (is_digit_char(w[i])) digits++;
        else if (is_letter_char(w[i])) letters++;
    }
    if (digits == n) return "DIGITS";
    if (letters == n) return "LETTERS";
    return "MIXED";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char w[64];
    while (t--) {
        scanf("%63s", w);
        printf("%s\n", kind_of(w));
    }
    return 0;
}
