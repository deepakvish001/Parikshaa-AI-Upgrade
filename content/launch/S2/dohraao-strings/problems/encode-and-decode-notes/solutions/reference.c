#include <stdio.h>
#include <string.h>

static char text[100005];
static char out[100005];

/* Runs with i and j: j walks to the end of the run that starts at i. */
void encode(const char *word) {
    int n = (int)strlen(word), len = 0, i = 0;
    while (i < n) {
        int j = i;
        while (j < n && word[j] == word[i]) j++;
        out[len++] = word[i];
        if (j - i > 1) len += sprintf(out + len, "%d", j - i);
        i = j;
    }
    out[len] = '\0';
    puts(out);
}

/* Read a letter, then all the digits after it as one number; no digits means 1. */
void decode(const char *code) {
    int n = (int)strlen(code), len = 0, i = 0;
    while (i < n) {
        char letter = code[i++];
        long num = 0;
        while (i < n && code[i] >= '0' && code[i] <= '9') num = num * 10 + (code[i++] - '0');
        if (num == 0) num = 1;
        for (long r = 0; r < num; r++) out[len++] = letter;
    }
    out[len] = '\0';
    puts(out);
}

int main(void) {
    int t;
    char op[4];
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        if (scanf("%3s %100004s", op, text) != 2) break;
        if (op[0] == 'E') encode(text);
        else decode(text);
    }
    return 0;
}
