#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void stamp(const char* s, int i, char* path, char codes[][41], int* total) {
    if (s[i] == '\0') {
        path[i] = '\0';
        strcpy(codes[(*total)++], path);
        return;
    }
    unsigned char c = s[i];
    if (isdigit(c)) {
        path[i] = c;
        stamp(s, i + 1, path, codes, total);
    } else {
        path[i] = toupper(c);
        stamp(s, i + 1, path, codes, total);
        path[i] = tolower(c);
        stamp(s, i + 1, path, codes, total);
    }
}

/* Writes every case variant of s (digits fixed) into codes, in dictionary order; returns how many. */
int badge_cases(const char* s, char codes[][41]) {
    char path[41];
    int total = 0;
    stamp(s, 0, path, codes, &total);
    return total;
}

int main(void) {
    static char codes[8200][41];
    char s[64];
    if (scanf("%63s", s) != 1) return 0;
    int total = badge_cases(s, codes);
    for (int i = 0; i < total; i++) puts(codes[i]);
    return 0;
}
