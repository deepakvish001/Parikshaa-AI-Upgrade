#include <stdio.h>
#include <string.h>

static char s[200005];

/* last[c]: the last position of letter c. The stack holds the answer so far; a bigger letter on top
   is thrown out for a smaller new letter only if a later copy of it is still coming. The answer is
   written into out (at most 26 letters and a closing 0). */
void stall_code(const char *s, char *out) {
    int n = strlen(s), last[26], used[26] = {0}, top = 0;
    for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (used[c - 'a']) continue;
        while (top > 0 && out[top - 1] > c && last[out[top - 1] - 'a'] > i) {
            used[out[top - 1] - 'a'] = 0;
            top--;
        }
        out[top++] = c;
        used[c - 'a'] = 1;
    }
    out[top] = 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char out[27];
    while (t--) {
        scanf("%200000s", s);
        stall_code(s, out);
        puts(out);
    }
    return 0;
}
