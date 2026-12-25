#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns +t if the first weaver wins in t knots, -t if the second one does, and 0 for a draw. */
int border_game(int k, int m, const char* kinds, char** motifs) {
    int total = 1;
    for (int i = 0; i < m; i++) total += (int)strlen(motifs[i]);
    int* nxt = (int*)calloc((size_t)total * 8, sizeof(int));
    char* bad = (char*)calloc(total, 1);
    char* good = (char*)calloc(total, 1);
    int states = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (char* p = motifs[i]; *p; p++) {
            int c = *p - 'a';
            if (!nxt[u * 8 + c]) nxt[u * 8 + c] = states++;
            u = nxt[u * 8 + c];
        }
        if (kinds[i] == 'U') bad[u] = 1;
        else good[u] = 1;
    }
    int* fail = (int*)calloc(states, sizeof(int));
    int* order = (int*)calloc(states, sizeof(int));
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        for (int c = 0; c < k; c++) {
            int v = nxt[u * 8 + c];
            int back = u ? nxt[fail[u] * 8 + c] : 0;
            if (v) {
                fail[v] = back;
                bad[v] |= bad[back];
                good[v] |= good[back];
                order[tail++] = v;
            } else {
                nxt[u * 8 + c] = back;
            }
        }
    }
    int* result = (int*)calloc(states, sizeof(int));
    int* length = (int*)calloc(states, sizeof(int));
    int* left = (int*)calloc(states, sizeof(int));
    int* queue = (int*)calloc(states, sizeof(int));
    int* head_of = (int*)malloc(states * sizeof(int));
    int* link = (int*)malloc((size_t)states * 8 * sizeof(int));
    int* from = (int*)malloc((size_t)states * 8 * sizeof(int));
    memset(head_of, -1, states * sizeof(int));
    int edges = 0, end = 0;
    for (int u = 0; u < states; u++) {
        if (bad[u] || good[u]) continue;
        for (int c = 0; c < k; c++) {
            int v = nxt[u * 8 + c];
            if (bad[v]) continue;
            if (good[v]) result[u] = 1;
            else {
                left[u]++;
                from[edges] = u;
                link[edges] = head_of[v];
                head_of[v] = edges++;
            }
        }
        if (result[u] == 1 || left[u] == 0) {
            if (result[u] == 0) result[u] = -1;
            length[u] = 1;
            queue[end++] = u;
        }
    }
    for (int head = 0; head < end; head++) {
        int v = queue[head];
        for (int e = head_of[v]; e >= 0; e = link[e]) {
            int u = from[e];
            if (result[u]) continue;
            if (result[v] == 1) {
                left[u]--;
                if (left[u]) continue;
            }
            result[u] = -result[v];
            length[u] = length[v] + 1;
            queue[end++] = u;
        }
    }
    return result[0] * length[0];
}

int main(void) {
    int k, m;
    if (scanf("%d %d", &k, &m) != 2) return 0;
    char* kinds = (char*)malloc(m);
    char** motifs = (char**)malloc(m * sizeof(char*));
    static char word[100005];
    for (int i = 0; i < m; i++) {
        char kind[4];
        if (scanf("%3s %100004s", kind, word) != 2) return 0;
        kinds[i] = kind[0];
        motifs[i] = (char*)malloc(strlen(word) + 1);
        strcpy(motifs[i], word);
    }
    int t = border_game(k, m, kinds, motifs);
    if (t == 0) puts("DRAW");
    else printf("%s %d\n", t > 0 ? "FIRST" : "SECOND", abs(t));
    return 0;
}
