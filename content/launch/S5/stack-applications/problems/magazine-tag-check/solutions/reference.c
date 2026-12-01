#include <stdio.h>
#include <string.h>

/* tok[k] holds token k, like "<poem>" or "</poem>". Names have at most 8 letters. */
static char tok[50000][16];
static char st[50000][16];

/* Writes "OK d" or "BAD i" into res for the m tokens in tok. */
void check_tags(int m, char *res) {
    int sz = 0, depth = 0;
    for (int k = 0; k < m; k++) {
        char name[16];
        int len = (int)strlen(tok[k]);
        if (tok[k][1] != '/') {
            memcpy(name, tok[k] + 1, len - 2);
            name[len - 2] = '\0';
            strcpy(st[sz++], name);
            if (sz > depth) depth = sz;
        } else {
            memcpy(name, tok[k] + 2, len - 3);
            name[len - 3] = '\0';
            if (sz == 0 || strcmp(st[sz - 1], name) != 0) {
                sprintf(res, "BAD %d", k + 1);
                return;
            }
            sz--;
        }
    }
    if (sz > 0) sprintf(res, "BAD %d", m + 1);
    else sprintf(res, "OK %d", depth);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char res[32];
    while (t--) {
        int m;
        scanf("%d", &m);
        for (int k = 0; k < m; k++) scanf("%15s", tok[k]);
        check_tags(m, res);
        puts(res);
    }
    return 0;
}
