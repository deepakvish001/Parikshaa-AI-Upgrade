#include <stdio.h>
#include <string.h>

static char buf[1 << 20];
static char *lines[100005];

/* Write into out the length of every line, one per line, then the longest line (the first one on a tie). */
void build_report(char **lines, int n, char *out) {
    int len = 0, best = 0, bestSize = (int)strlen(lines[0]);
    for (int k = 0; k < n; k++) {
        int size = (int)strlen(lines[k]);
        len += sprintf(out + len, "%d\n", size);
        if (size > bestSize) {
            best = k;
            bestSize = size;
        }
    }
    len += sprintf(out + len, "%s\n", lines[best]);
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
