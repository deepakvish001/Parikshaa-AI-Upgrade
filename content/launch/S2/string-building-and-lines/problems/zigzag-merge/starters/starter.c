#include <stdio.h>
#include <string.h>

static char a[800005], b[800005], r[1600010];
static char out[1700000];

/* Write into r: a[0] b[0] a[1] b[1] ... as long as both words have a letter at that index,
   then the rest of the longer word. Example: "riya" and "aman" give "raimyaan". */
void zigzag_merge(const char *a, const char *b, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    size_t len = 0;
    while (t--) {
        if (scanf("%800000s %800000s", a, b) != 2) break;
        zigzag_merge(a, b, r);
        size_t l = strlen(r);
        memcpy(out + len, r, l);
        len += l;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
