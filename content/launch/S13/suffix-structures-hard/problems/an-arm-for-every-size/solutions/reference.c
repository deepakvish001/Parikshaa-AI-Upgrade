#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* reach[i]: length of the longest piece of s that fits at position i of t.
   Both strings are read backwards, so a piece that starts at i ends there. */
static int* longest_pieces(const char* s, int n, const char* t, int m) {
    int cap = 2 * n + 2, states = 1, last = 0;
    int(*nxt)[26] = calloc(cap, sizeof *nxt); /* 0 means "no transition" */
    int* link = calloc(cap, sizeof(int));
    int* len = calloc(cap, sizeof(int));
    link[0] = -1;
    for (int i = n - 1; i >= 0; i--) {
        int x = s[i] - 'a', cur = states++, p = last;
        len[cur] = len[last] + 1;
        while (p != -1 && !nxt[p][x]) {
            nxt[p][x] = cur;
            p = link[p];
        }
        if (p != -1) {
            int q = nxt[p][x];
            if (len[q] == len[p] + 1) {
                link[cur] = q;
            } else {
                int clone = states++;
                memcpy(nxt[clone], nxt[q], sizeof nxt[q]);
                len[clone] = len[p] + 1;
                link[clone] = link[q];
                link[q] = link[cur] = clone;
                while (p != -1 && nxt[p][x] == q) {
                    nxt[p][x] = clone;
                    p = link[p];
                }
            }
        }
        last = cur;
    }
    int* reach = malloc(m * sizeof(int));
    int state = 0, have = 0;
    for (int i = m - 1; i >= 0; i--) {
        int x = t[i] - 'a';
        while (state && !nxt[state][x]) {
            state = link[state];
            have = len[state];
        }
        if (nxt[state][x]) {
            state = nxt[state][x];
            have++;
        }
        reach[i] = have;
    }
    free(nxt);
    free(link);
    free(len);
    return reach;
}

/* Writes the smallest number of pieces for the sizes 1, 2, ..., m into answer[0..m-1]. */
void arm_plan(const char* s, int n, const char* t, int m, int* answer) {
    int* reach = longest_pieces(s, n, t, m);
    int* first = malloc((m + 1) * sizeof(int)); /* lists of positions by their longest piece */
    int* after = malloc((m + 1) * sizeof(int));
    int* up = malloc((m + 1) * sizeof(int));
    int* jumps = calloc(m + 1, sizeof(int));
    int possible = 1;
    for (int i = 0; i <= m; i++) {
        first[i] = -1;
        up[i] = i;
    }
    for (int i = 0; i < m; i++) {
        if (reach[i] == 0) possible = 0;
        after[i] = first[reach[i]];
        first[reach[i]] = i;
    }
    for (int size = 1; size <= m; size++) {
        if (!possible) {
            answer[size - 1] = -1;
            continue;
        }
        for (int i = first[size - 1]; i != -1; i = after[i]) {
            up[i] = i + size - 1;
            jumps[i] = 1;
        }
        int at = 0, used = 0;
        while (1) {
            while (up[at] != at) {
                int p = up[at];
                jumps[at] += jumps[p];
                up[at] = up[p];
                used += jumps[at];
                at = up[at];
            }
            if (at == m) break;
            used++;
            at += size;
        }
        answer[size - 1] = used;
    }
    free(reach);
    free(first);
    free(after);
    free(up);
    free(jumps);
}

int main(void) {
    static char s[100005], t[100005];
    if (scanf("%100004s %100004s", s, t) != 2) return 0;
    int n = strlen(s), m = strlen(t);
    int* answer = malloc(m * sizeof(int));
    arm_plan(s, n, t, m, answer);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", answer[i]);
    printf("\n");
    free(answer);
    return 0;
}
