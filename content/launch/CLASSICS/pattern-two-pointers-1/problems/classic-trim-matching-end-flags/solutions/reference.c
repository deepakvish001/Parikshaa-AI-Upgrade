#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int shortest_row(const char* s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j && s[i] == s[j]) {
        char c = s[i];
        while (i <= j && s[i] == c) i++;
        while (j >= i && s[j] == c) j--;
    }
    return j - i + 1;
}

static char text[100005];

int main(void) {
    if (scanf("%100000s", text) != 1) return 0;
    printf("%d\n", shortest_row(text));
    return 0;
}
