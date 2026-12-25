#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s[i] is 'H' or 'E': the language of the caller at place i. */
int fewest_switches(const char* s) {
    int n = (int)strlen(s);
    int blocks = 1, lone = 0, inner = 0;
    for (int i = 0; i < n; i++) {
        int first = i == 0 || s[i - 1] != s[i];
        int last = i == n - 1 || s[i + 1] != s[i];
        if (i > 0 && first) blocks++;
        if (first && last) {
            lone = 1;
            if (i > 0 && i < n - 1) inner = 1;
        }
    }
    if (inner && blocks >= 4) return blocks - 3;
    if (lone && blocks >= 3) return blocks - 2;
    return blocks - 1;
}

static char text[200005];

int main(void) {
    if (scanf("%200001s", text) != 1) return 0;
    printf("%d\n", fewest_switches(text));
    return 0;
}
