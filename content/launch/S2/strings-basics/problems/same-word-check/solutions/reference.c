#include <stdio.h>
#include <string.h>

/* strcmp returns 0 when the two texts are equal. */
int same_word(const char *a, const char *b) {
    return strcmp(a, b) == 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char a[40], b[40];
    while (t--) {
        scanf("%39s %39s", a, b);
        puts(same_word(a, b) ? "SAME" : "DIFFERENT");
    }
    return 0;
}
