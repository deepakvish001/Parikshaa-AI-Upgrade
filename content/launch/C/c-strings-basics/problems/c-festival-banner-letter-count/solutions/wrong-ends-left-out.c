#include <ctype.h>
#include <stdio.h>

void count_banner(const char *word, int *upper, int *lower, int *digit, int *other) {
    *upper = 0;
    *lower = 0;
    *digit = 0;
    *other = 0;
    for (int i = 0; word[i] != '\0'; i++) {
        unsigned char c = (unsigned char)word[i];
        if (c > 'A' && c < 'Z') (*upper)++;
        else if (c > 'a' && c < 'z') (*lower)++;
        else if (c > '0' && c < '9') (*digit)++;
        else (*other)++;
    }
}

int main(void) {
    char word[101];
    int t;
    int upper = 0, lower = 0, digit = 0, other = 0;
    if (scanf("%d", &t) != 1) return 0;
    while (t-- > 0) {
        if (scanf("%100s", word) != 1) return 0;
        count_banner(word, &upper, &lower, &digit, &other);
        printf("%d %d %d %d\n", upper, lower, digit, other);
    }
    return 0;
}
