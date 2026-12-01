#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXLINE 900005

/* Frames of a linked stack: frame k has a name (start and length in a char pool) and a parent.
   Frame 0 is the root and is its own parent. A directory is the index of its top frame. */
static char *pool;
static int pool_len = 0;
static int *name_at, *name_len, *parent;
static int frames = 1, cap = 0;
static int cur = 0, prev_dir = 0;
static char line[MAXLINE];
static int *stk;

static void add_frame(const char *s, int len, int par) {
    if (frames == cap) {
        cap *= 2;
        name_at = realloc(name_at, cap * sizeof(int));
        name_len = realloc(name_len, cap * sizeof(int));
        parent = realloc(parent, cap * sizeof(int));
    }
    memcpy(pool + pool_len, s, len);
    name_at[frames] = pool_len;
    name_len[frames] = len;
    parent[frames] = par;
    pool_len += len;
    frames++;
}

static void change_dir(const char *path) {
    if (strcmp(path, "-") == 0) {
        int t = cur; cur = prev_dir; prev_dir = t;
        return;
    }
    int node = path[0] == '/' ? 0 : cur;
    int n = (int)strlen(path), i = 0;
    while (i <= n) {
        int j = i;
        while (j < n && path[j] != '/') j++;
        int len = j - i;
        if (len == 0 || (len == 1 && path[i] == '.')) { i = j + 1; continue; }
        if (len == 2 && path[i] == '.' && path[i + 1] == '.') node = parent[node];
        else { add_frame(path + i, len, node); node = frames - 1; }
        i = j + 1;
    }
    prev_dir = cur;
    cur = node;
}

static void print_dir(void) {
    int top = 0;
    for (int node = cur; node != 0; node = parent[node]) stk[top++] = node;
    if (top == 0) { putchar('/'); }
    while (top > 0) {
        int f = stk[--top];
        putchar('/');
        fwrite(pool + name_at[f], 1, name_len[f], stdout);
    }
    putchar('\n');
}

int main(void) {
    int q;
    cap = 1 << 16;
    pool = malloc(MAXLINE * 2);
    name_at = malloc(cap * sizeof(int));
    name_len = malloc(cap * sizeof(int));
    parent = malloc(cap * sizeof(int));
    stk = malloc(sizeof(int) * (MAXLINE));
    parent[0] = 0;
    if (!fgets(line, sizeof line, stdin)) return 0;
    q = atoi(line);
    while (q--) {
        if (!fgets(line, sizeof line, stdin)) break;
        int n = (int)strlen(line);
        while (n > 0 && (line[n - 1] == '\n' || line[n - 1] == '\r')) line[--n] = 0;
        if (strcmp(line, "pwd") == 0) print_dir();
        else change_dir(line + 3);
    }
    return 0;
}
