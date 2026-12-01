#include <stdio.h>
#include <string.h>

static char buf[1 << 20];
static char *lines[100005];
static char *word[400005];
static int col[400005], cnt[400005], start[400005];
static char *placed[400005];

/* Column j holds the j-th word of every line that has one, in line order.
   Every word gets its column number, then the words are grouped by column
   in one pass (a stable count), so each word is touched a fixed number of times. */
void columns(char **lines, int n, char *out) {
    int total = 0, m = 0, len = 0;
    for (int k = 0; k < n; k++) {
        char *p = lines[k];
        int j = 0;
        while (*p) {
            while (*p == ' ') p++;
            if (!*p) break;
            word[total] = p;
            col[total++] = j++;
            while (*p && *p != ' ') p++;
            if (*p) *p++ = '\0';
        }
        if (j > m) m = j;
    }
    for (int w = 0; w < total; w++) cnt[col[w]]++;
    for (int j = 0, s = 0; j < m; j++) {
        start[j] = s;
        s += cnt[j];
    }
    for (int w = 0; w < total; w++) placed[start[col[w]]++] = word[w];
    for (int j = 0, w = 0; j < m; j++) {
        for (int c = 0; c < cnt[j]; c++, w++) {
            if (c > 0) out[len++] = ' ';
            size_t l = strlen(placed[w]);
            memcpy(out + len, placed[w], l);
            len += (int)l;
        }
        out[len++] = '\n';
    }
    out[len] = '\0';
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
