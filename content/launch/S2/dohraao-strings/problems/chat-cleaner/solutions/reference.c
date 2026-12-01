#include <stdio.h>
#include <string.h>

static char line[200005];
static char out[200005];

int main(void) {
    if (!fgets(line, sizeof line, stdin)) return 0;
    int n = (int)strlen(line), k = 0;
    while (n > 0 && (line[n - 1] == '\n' || line[n - 1] == '\r')) line[--n] = '\0';
    /* One walk: write a space only when a space follows a written character and a word comes after. */
    int pending = 0;
    for (int i = 0; i < n; i++) {
        char c = line[i];
        if (c == ' ') {
            if (k > 0) pending = 1;
            continue;
        }
        if (pending) out[k++] = ' ';
        pending = 0;
        if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
        out[k++] = c;
    }
    out[k] = '\0';
    puts(out);
    return 0;
}
