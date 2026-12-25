#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void automaton(const char* w, int n, int (*table)[26]) {
    static int pi[2005];
    pi[0] = 0;
    for (int i = 0; i < n; i++) {
        if (i) {
            int j = pi[i - 1];
            while (j && w[i] != w[j]) j = pi[j - 1];
            if (w[i] == w[j]) j++;
            pi[i] = j;
            memcpy(table[i], table[pi[i - 1]], sizeof(table[i]));
        } else {
            memset(table[i], 0, sizeof(table[i]));
        }
        table[i][w[i] - 'a'] = i + 1;
    }
}
/* Write "Meena L", "Raju L" or "Draw" into out. */
void race_winner(const char* a, const char* b, const char* x, const char* y, char* out) {
    static int da[2005][26], db[2005][26];
    int la = (int)strlen(a), lb = (int)strlen(b);
    automaton(a, la, da);
    automaton(b, lb, db);
    int cap = 2 * (la + lb) + 8;
    int* ids = (int*)calloc((size_t)la * lb * 2, sizeof(int));
    int (*states)[3] = calloc(cap, sizeof(*states));
    int* first = (int*)malloc(cap * sizeof(int));
    int* next_edge = (int*)malloc((size_t)cap * 26 * sizeof(int));
    int* source = (int*)malloc((size_t)cap * 26 * sizeof(int));
    int* left = (int*)calloc(cap, sizeof(int));
    int* who = (int*)calloc(cap, sizeof(int));
    int* dist = (int*)calloc(cap, sizeof(int));
    int* order = (int*)calloc(cap, sizeof(int));
    memset(first, -1, cap * sizeof(int));
    int total = 1, edges = 0;
    ids[0] = 2;
    for (int head = 0; head < total; head++) {
        int i = states[head][0], j = states[head][1], t = states[head][2];
        int u = head + 2;
        for (const char* key_char = t ? y : x; *key_char; key_char++) {
            int c = *key_char - 'a';
            int ni = da[i][c], nj = db[j][c], v;
            if (ni == la) v = 0;
            else if (nj == lb) v = 1;
            else {
                int key = (ni * lb + nj) * 2 + (1 - t);
                if (!ids[key]) {
                    ids[key] = total + 2;
                    states[total][0] = ni;
                    states[total][1] = nj;
                    states[total][2] = 1 - t;
                    total++;
                }
                v = ids[key];
            }
            source[edges] = u;
            next_edge[edges] = first[v];
            first[v] = edges++;
            left[u]++;
        }
    }
    who[0] = 1;
    who[1] = 2;
    order[1] = 1;
    int count = 2;
    for (int h = 0; h < count; h++) {
        int v = order[h];
        for (int e = first[v]; e >= 0; e = next_edge[e]) {
            int u = source[e];
            if (who[u]) continue;
            int mover = states[u - 2][2] + 1;
            left[u]--;
            if (who[v] == mover || left[u] == 0) {
                who[u] = who[v];
                dist[u] = dist[v] + 1;
                order[count++] = u;
            }
        }
    }
    if (!who[2]) strcpy(out, "Draw");
    else sprintf(out, "%s %d", who[2] == 1 ? "Meena" : "Raju", dist[2]);
    free(ids);
    free(states);
    free(first);
    free(next_edge);
    free(source);
    free(left);
    free(who);
    free(dist);
    free(order);
}

int main(void) {
    static char a[2005], b[2005], x[30], y[30], out[40];
    if (scanf("%2000s %2000s %26s %26s", a, b, x, y) != 4) return 0;
    race_winner(a, b, x, y, out);
    puts(out);
    return 0;
}
