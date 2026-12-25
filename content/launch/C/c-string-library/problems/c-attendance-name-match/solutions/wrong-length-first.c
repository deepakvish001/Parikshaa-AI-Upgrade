#include <stdio.h>
#include <string.h>

void match_name(char names[][21], int n, const char *called, int *before, int *same, int *after) {
    *before = *same = *after = 0;
    for (int i = 0; i < n; i++) {
        int r = (int)strlen(names[i]) - (int)strlen(called);
        if (r == 0) r = strcmp(names[i], called);
        if (r < 0) (*before)++;
        else if (r == 0) (*same)++;
        else (*after)++;
    }
}

static char names[1000][21];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%20s", names[i]);
    while (q--) {
        char called[21];
        int before = 0, same = 0, after = 0;
        scanf("%20s", called);
        match_name(names, n, called, &before, &same, &after);
        printf("%d %d %d\n", before, same, after);
    }
    return 0;
}
