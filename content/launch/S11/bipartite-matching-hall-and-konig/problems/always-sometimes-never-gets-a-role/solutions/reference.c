#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[2][2001], nxt[2][6000], to[2][6000], own_of[2][2001];
static char seen[2001];

int place(int x) {
    for (int e = head[0][x]; e >= 0; e = nxt[0][e]) {
        int y = to[0][e];
        if (seen[y]) continue;
        seen[y] = 1;
        if (!own_of[1][y] || place(own_of[1][y])) {
            own_of[1][y] = x;
            own_of[0][x] = y;
            return 1;
        }
    }
    return 0;
}

void letters(int side, int n, char* text) {
    static char out[2001];
    static int todo[2001];
    int top = 0;
    memset(out, 0, sizeof out);
    for (int v = 1; v <= n; v++)
        if (!own_of[side][v]) {
            out[v] = 1;
            todo[top++] = v;
        }
    while (top > 0) {
        int v = todo[--top];
        for (int e = head[side][v]; e >= 0; e = nxt[side][e]) {
            int back = own_of[1 - side][to[side][e]];
            if (back && !out[back]) {
                out[back] = 1;
                todo[top++] = back;
            }
        }
    }
    for (int v = 1; v <= n; v++) text[v - 1] = head[side][v] < 0 ? 'N' : out[v] ? 'S' : 'A';
    text[n] = 0;
}

/* Pair i is (x[i], y[i]). Write the actor letters and the role letters as strings. */
void casting_chances(int n, int m, int k, const int* x, const int* y, char* actors, char* roles) {
    memset(head, -1, sizeof head);
    for (int i = 0; i < k; i++) {
        to[0][i] = y[i];
        nxt[0][i] = head[0][x[i]];
        head[0][x[i]] = i;
        to[1][i] = x[i];
        nxt[1][i] = head[1][y[i]];
        head[1][y[i]] = i;
    }
    for (int v = 1; v <= n; v++) {
        memset(seen, 0, sizeof seen);
        place(v);
    }
    letters(0, n, actors);
    letters(1, m, roles);
}

int main(void) {
    static int x[6000], y[6000];
    static char actors[2002], roles[2002];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < k; i++)
        if (scanf("%d %d", &x[i], &y[i]) != 2) return 0;
    casting_chances(n, m, k, x, y, actors, roles);
    printf("%s\n%s\n", actors, roles);
    return 0;
}
