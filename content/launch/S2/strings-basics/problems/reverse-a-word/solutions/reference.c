#include <stdio.h>
#include <string.h>

/* Walk from the last index n - 1 down to index 0 and write each character into r. */
void reverse_word(const char *s, char *r) {
    int n = (int)strlen(s);
    int j = 0;
    for (int i = n - 1; i >= 0; i--) {
        r[j] = s[i];
        j++;
    }
    r[j] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[64], r[64];
    while (t--) {
        scanf("%63s", s);
        reverse_word(s, r);
        printf("%s\n", r);
    }
    return 0;
}
