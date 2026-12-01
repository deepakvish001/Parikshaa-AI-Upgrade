#include <stdio.h>
#include <string.h>

static char s[300005];

int main(void) {
    if (!fgets(s, sizeof s, stdin)) return 0;
    int n = (int)strlen(s);
    while (n > 0 && (s[n - 1] == '\n' || s[n - 1] == '\r')) n--;
    /* First pass: count the words. Second pass: print them. Both cut the strip the same way. */
    for (int pass = 0; pass < 2; pass++) {
        int i = 0, k = 0;
        while (i < n) {
            int j = i, length = 0;
            while (s[j] != '#') {
                length = length * 10 + (s[j] - '0');
                j++;
            }
            if (pass == 1) {
                fwrite(s + j + 1, 1, length, stdout);
                putchar('\n');
            }
            k++;
            i = j + 1 + length;
        }
        if (pass == 0) printf("%d\n", k);
    }
    return 0;
}
