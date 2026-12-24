#include <stdio.h>
#include <stdlib.h>
#include <string.h>

const char* fix_tag(const char* s, const char* t) {
    size_t n = strlen(s), m = strlen(t), i = 0;
    while (i < n && i < m && s[i] == t[i]) i++;
    if (strcmp(s, t) == 0) return "SAME";
    if (n == m && strcmp(s + i + 1, t + i + 1) == 0) return "CHANGE";
    if (n + 1 == m && strcmp(s + i, t + i + 1) == 0) return "ADD";
    if (n == m + 1 && strcmp(s + i + 1, t + i) == 0) return "REMOVE";
    return "NO";
}

static char first[100005], second[100005];

int main(void) {
    if (scanf("%100004s %100004s", first, second) != 2) return 0;
    printf("%s\n", fix_tag(first, second));
    return 0;
}
