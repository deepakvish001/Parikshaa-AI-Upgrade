#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int note_changes(const char* s) {
    int changes = 0;
    for (int i = 1; s[i] != '\0'; i++) {
        if (s[i] != s[i - 1]) changes++;
    }
    return changes;
}

int main(void) {
    static char s[1005];
    if (scanf("%1000s", s) != 1) return 0;
    printf("%d\n", note_changes(s));
    return 0;
}
