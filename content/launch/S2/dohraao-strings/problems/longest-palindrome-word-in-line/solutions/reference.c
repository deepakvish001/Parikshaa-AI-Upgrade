#include <stdio.h>
#include <string.h>

static char line[200005];

/* Two indices walk in from both ends; one mismatch is enough to say no. */
int is_palindrome(const char *w, int len) {
    int i = 0, j = len - 1;
    while (i < j) {
        if (w[i] != w[j]) return 0;
        i++;
        j--;
    }
    return 1;
}

int main(void) {
    if (!fgets(line, sizeof line, stdin)) return 0;
    int n = (int)strcspn(line, "\r\n");
    line[n] = '\0';
    int best_start = -1, best_len = 0;
    int start = 0;
    for (int i = 0; i <= n; i++) {
        if (line[i] == ' ' || line[i] == '\0') {
            int len = i - start;
            if (len > 0 && is_palindrome(line + start, len) && len > best_len) {
                best_start = start;
                best_len = len;
            }
            start = i + 1;
        }
    }
    if (best_start < 0) {
        puts("NONE");
    } else {
        line[best_start + best_len] = '\0';
        printf("%s %d\n", line + best_start, best_len);
    }
    return 0;
}
