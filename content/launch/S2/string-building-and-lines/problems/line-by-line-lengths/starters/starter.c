#include <stdio.h>
#include <string.h>

static char buf[1 << 20];
static char *lines[100005];

/* Write into out the whole output: the length of every line, one per line,
   then the longest line itself (the first one on a tie). End every line with '\n'.
   A line can be empty, and spaces count as characters. */
void build_report(char **lines, int n, char *out) {
    /* TODO: your code here */
    out[0] = '\0';
}

/* Cuts the whole input into lines in place; a missing line becomes "". */
int main(void) {
    static char out[1 << 21];
    static char empty[1] = "";
    size_t got = fread(buf, 1, sizeof buf - 1, stdin);
    buf[got] = '\0';
    char *p = buf;
    char *end = strchr(p, '\n');
    if (end) *end = '\0';
    int n;
    sscanf(p, "%d", &n);
    p = end ? end + 1 : buf + got;
    for (int k = 0; k < n; k++) {
        if (p >= buf + got) { lines[k] = empty; continue; }
        end = strchr(p, '\n');
        if (end) *end = '\0';
        size_t l = strlen(p);
        if (l > 0 && p[l - 1] == '\r') p[l - 1] = '\0';
        lines[k] = p;
        p = end ? end + 1 : buf + got;
    }
    build_report(lines, n, out);
    fputs(out, stdout);
    return 0;
}
