#include <stdio.h>
#include <stdlib.h>

/* Read the whole input with fread into 1 buffer, then walk it line by line: a note's text has
   spaces. A blank line (empty or only spaces) is not a command. */
void solve(char *buf, size_t len) {
    /* TODO: read m, then the lines; print 1 line for every sum, max and show */
    (void)buf;
    (void)len;
}

int main(void) {
    size_t cap = 1 << 20, len = 0, got;
    char *buf = malloc(cap);
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, cap *= 2);
    }
    solve(buf, len);
    return 0;
}
