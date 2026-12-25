#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int mirror_part(const char* s, int a, int b) {
    while (a < b) {
        if (s[a] != s[b]) return 0;
        a++;
        b--;
    }
    return 1;
}

int card_to_remove(const char* s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j && s[i] == s[j]) {
        i++;
        j--;
    }
    if (i >= j) return 0;
    if (mirror_part(s, i + 1, j)) return i + 1;
    if (mirror_part(s, i, j - 1)) return j + 1;
    return -1;
}

static char text[100005];

int main(void) {
    if (scanf("%100000s", text) != 1) return 0;
    printf("%d\n", card_to_remove(text));
    return 0;
}
