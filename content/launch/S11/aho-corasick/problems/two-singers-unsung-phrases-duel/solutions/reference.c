#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void game_results(int k, int m, char** words, int q, char** openings, char results[][16]) {
    static int go[50005][6], fail[50005], order[50005], left[50005], turns[50005], queue[50005];
    static int head[50005], next_edge[300050], from[300050];
    static char bad[50005], wins[50005];
    int size = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (const char* p = words[i]; *p; p++) {
            int c = *p - 'a';
            if (!go[u][c]) go[u][c] = size++;
            u = go[u][c];
        }
        bad[u] = 1;
    }
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        if (u) bad[u] |= bad[fail[u]];
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order[tail++] = v;
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    int edges = 0, count = 0;
    for (int u = 0; u < size; u++) head[u] = -1;
    for (int u = 0; u < size; u++) {
        if (bad[u]) continue;
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (!bad[v]) {
                left[u]++;
                from[edges] = u;
                next_edge[edges] = head[v];
                head[v] = edges++;
            }
        }
        if (!left[u]) {
            turns[u] = 1;
            queue[count++] = u;
        }
    }
    for (int at = 0; at < count; at++) {
        int v = queue[at];
        for (int e = head[v]; e >= 0; e = next_edge[e]) {
            int u = from[e];
            if (turns[u]) continue;
            if (!wins[v]) {
                wins[u] = 1;
                turns[u] = turns[v] + 1;
                queue[count++] = u;
            } else if (--left[u] == 0) {
                turns[u] = turns[v] + 1;
                queue[count++] = u;
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int u = 0;
        for (const char* p = openings[i]; *p; p++) u = go[u][*p - 'a'];
        if (!turns[u]) strcpy(results[i], "FOREVER");
        else sprintf(results[i], "%s %d", wins[u] ? "WIN" : "LOSE", turns[u]);
    }
}

static char buffer[100005];

static char** read_strings(int count) {
    char** out = (char**)malloc(count * sizeof(char*));
    for (int i = 0; i < count; i++) {
        if (scanf("%100000s", buffer) != 1) exit(0);
        out[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(out[i], buffer);
    }
    return out;
}

static char results[10005][16];

int main(void) {
    int k, m, q;
    if (scanf("%d %d %d", &k, &m, &q) != 3) return 0;
    char** words = read_strings(m);
    char** openings = read_strings(q);
    game_results(k, m, words, q, openings, results);
    for (int i = 0; i < q; i++) puts(results[i]);
    return 0;
}
