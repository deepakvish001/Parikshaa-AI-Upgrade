#include <stdio.h>
#include <stdlib.h>

/* A boss chain can be 100000 people long. This C reference is iterative (no deep recursion):
   it climbs with a loop, remembers the people passed in its own stack array, and fills their
   levels on the way back. It does exactly what the recursive level_of does, frame by frame. */
static int boss[100001];
static int level[100001]; /* 0 means "not known yet" */
static int path[100001];  /* our own call stack */

int level_of(int i) {
    int top = 0;
    int x = i;
    /* Going down the "calls": climb until a top boss is passed or a level is known. */
    while (x != 0 && level[x] == 0) {
        path[top++] = x;
        x = boss[x];
    }
    /* Base case: above a top boss the level is 0; a known level is used as it is. */
    int known = (x == 0) ? 0 : level[x];
    /* Coming back up: pop the highest person first and add 1 each time. */
    while (top > 0) {
        int y = path[--top];
        known = known + 1;
        level[y] = known;
    }
    return level[i];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
        if (scanf("%d", &boss[i]) != 1) return 0;
    char *out = malloc((size_t)n * 8 + 16);
    size_t len = 0;
    int deepest = 0;
    for (int i = 1; i <= n; i++) {
        int d = level_of(i);
        len += sprintf(out + len, "%d%c", d, i == n ? '\n' : ' ');
        if (d > deepest) deepest = d;
    }
    len += sprintf(out + len, "%d\n", deepest);
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
