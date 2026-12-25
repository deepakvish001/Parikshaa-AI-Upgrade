#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the new tag (or NONE) into out. */
void next_tag(const char* tag, int k, int m, char** words, char* out) {
    static int go[30005][10], fail[30005], order[30005], left[30005], room[30005], best[30005], ready[30005];
    static int head[30005], next_edge[300050], from[300050], seen[100005];
    static char bad[30005];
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
    int n = strlen(tag), tail = 1;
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
    for (int u = 0; u < size; u++) head[u] = -1, room[u] = n;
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
        if (!left[u]) ready[count++] = u;
    }
    for (int at = 0; at < count; at++) {
        int v = ready[at];
        room[v] = best[v];
        for (int e = head[v]; e >= 0; e = next_edge[e]) {
            int u = from[e];
            if (room[v] + 1 > best[u]) best[u] = room[v] + 1;
            if (--left[u] == 0) ready[count++] = u;
        }
    }
    int length = 1;
    for (int i = 0; i < n; i++) {
        int v = go[seen[length - 1]][tag[i] - 'a'];
        if (bad[v]) break;
        seen[length++] = v;
    }
    for (int i = (length < n ? length : n) - 1; i >= 0; i--) {
        int rest = n - i - 1;
        for (int c = tag[i] - 'a' + 1; c < k; c++) {
            int u = go[seen[i]][c];
            if (!bad[u] && room[u] >= rest) {
                memcpy(out, tag, i);
                int at = i;
                out[at++] = 'a' + c;
                while (rest) {
                    rest--;
                    for (int d = 0; d < k; d++) {
                        int v = go[u][d];
                        if (!bad[v] && room[v] >= rest) {
                            u = v;
                            out[at++] = 'a' + d;
                            break;
                        }
                    }
                }
                out[at] = 0;
                return;
            }
        }
    }
    strcpy(out, "NONE");
}

static char tag[100005], buffer[100005], out[100005];

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d %100000s", &n, &k, &m, tag) != 4) return 0;
    char** words = (char**)malloc(m * sizeof(char*));
    for (int i = 0; i < m; i++) {
        if (scanf("%100000s", buffer) != 1) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    next_tag(tag, k, m, words, out);
    printf("%s\n", out);
    return 0;
}
