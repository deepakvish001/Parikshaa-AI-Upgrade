#include <stdio.h>
#include <string.h>

static char buf[1 << 20];
static char *lines[100005];

/* Write into out the whole output. Let m be the most words in any line.
   Output line j (j = 1..m) has the j-th word of every line that has one, in line order,
   with single spaces between them. Words in a line can be split by many spaces.
   End every output line with '\n'. You may change the lines in place. */
void columns(char **lines, int n, char *out) {
    /* TODO: your code here */
    out[0] = '\0';
}

/* Cuts the whole input into lines in place; a missing line becomes "". */
int main(void) {
    static char out[1 << 20];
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
    columns(lines, n, out);
    fputs(out, stdout);
    return 0;
}
