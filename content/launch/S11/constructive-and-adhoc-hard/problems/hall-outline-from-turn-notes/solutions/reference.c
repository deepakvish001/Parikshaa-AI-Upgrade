#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* up_line;
static int* down_line;

static void link_lines(int u, int v) {
    up_line[u] = v;
    down_line[v] = u;
}

static void insert_line(int line, int near, int forward) {
    int u = forward ? near : down_line[near], v = up_line[u];
    link_lines(u, line);
    link_lines(line, v);
}

/* Writes the corners into x[] and y[] and returns 1, or returns 0 if no hall has these turns. */
int hall_outline(const char* s, int* x, int* y) {
    int n = strlen(s), difference = 0;
    for (int i = 0; i < n; i++) difference += s[i] == 'L' ? 1 : -1;
    if (abs(difference) != 4) return 0;
    int mirrored = difference < 0;
    int* left = (int*)malloc(sizeof(int) * n);
    int* gone = (int*)calloc(n, sizeof(int));
    int* head = (int*)malloc(sizeof(int) * n);
    int* before = (int*)malloc(sizeof(int) * n);
    int* after = (int*)malloc(sizeof(int) * n);
    int* todo = (int*)malloc(sizeof(int) * 3 * n);
    int* undo = (int*)malloc(sizeof(int) * 4 * n);
    int* rank = (int*)malloc(sizeof(int) * n);
    int size = 0;
    for (int i = 0, d = 0; i < n; i++) {
        left[i] = (s[i] == 'L') != mirrored;
        d = (d + (left[i] ? 1 : 3)) % 4;
        head[i] = d;
        before[i] = (i + n - 1) % n;
        after[i] = (i + 1) % n;
        todo[size++] = i;
    }
    int alive = n, done = 0;
    while (alive > 4) {
        int c = todo[--size];
        int b = before[c], a = before[b];
        if (gone[c] || left[c] || !left[a] || !left[b]) continue;
        int p = before[a];
        after[p] = c;
        before[c] = p;
        gone[a] = gone[b] = 1;
        left[c] = 1;
        alive -= 2;
        undo[4 * done] = a;
        undo[4 * done + 1] = b;
        undo[4 * done + 2] = c;
        undo[4 * done + 3] = p;
        done++;
        todo[size++] = after[after[c]];
        todo[size++] = after[c];
    }
    /* wall i starts at corner i and lies on its own line; n and n + 1 are the two list heads */
    up_line = (int*)malloc(sizeof(int) * (n + 2));
    down_line = (int*)malloc(sizeof(int) * (n + 2));
    int start = 0;
    while (gone[start]) start++;
    int wall[4];
    for (int i = 0, at = start; i < 4; i++, at = after[at]) wall[head[at]] = at;
    link_lines(n, wall[3]);
    link_lines(wall[3], wall[1]);
    link_lines(wall[1], n);
    link_lines(n + 1, wall[0]);
    link_lines(wall[0], wall[2]);
    link_lines(wall[2], n + 1);
    for (int i = done - 1; i >= 0; i--) {
        int a = undo[4 * i], b = undo[4 * i + 1], c = undo[4 * i + 2], p = undo[4 * i + 3];
        insert_line(a, c, head[p] < 2);
        insert_line(b, p, head[c] < 2);
    }
    for (int list_head = n; list_head < n + 2; list_head++) {
        int number = 0;
        for (int at = up_line[list_head]; at != list_head; at = up_line[at]) rank[at] = ++number;
    }
    for (int i = 0; i < n; i++) {
        int u = (i + n - 1) % n, v = i;
        if (head[u] % 2 == 0) {
            v = u;
            u = i;
        }
        x[i] = mirrored ? n / 2 + 1 - rank[u] : rank[u];
        y[i] = rank[v];
    }
    free(left);
    free(gone);
    free(head);
    free(before);
    free(after);
    free(todo);
    free(undo);
    free(rank);
    free(up_line);
    free(down_line);
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[30005];
    static int x[30005], y[30005];
    while (t--) {
        if (scanf("%30000s", s) != 1) return 0;
        if (!hall_outline(s, x, y)) {
            printf("-1\n");
            continue;
        }
        int n = strlen(s);
        for (int i = 0; i < n; i++) printf("%d %d\n", x[i], y[i]);
    }
    return 0;
}
