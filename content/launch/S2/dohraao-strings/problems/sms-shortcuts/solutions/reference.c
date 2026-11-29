#include <stdio.h>
#include <string.h>

char shorts[50][8], fulls[50][20];
int k;

/* Compare the whole word with every shortcut. Only an exact match is replaced. */
const char *expand_word(const char *w) {
    for (int i = 0; i < k; i++) {
        if (strcmp(w, shorts[i]) == 0) return fulls[i];
    }
    return w;
}

int main(void) {
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) scanf("%7s %19s", shorts[i], fulls[i]);
    char w[32];
    int first = 1;
    /* The message is the last line, so reading words until the end reads exactly its words. */
    while (scanf("%31s", w) == 1) {
        if (!first) putchar(' ');
        fputs(expand_word(w), stdout);
        first = 0;
    }
    putchar('\n');
    return 0;
}
