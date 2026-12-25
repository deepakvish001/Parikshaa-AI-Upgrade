#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* For opening j write result[j] (1 win, -1 lose, 0 draw) and strikes[j]. The empty opening is "-". */
void bell_duel(int k, int n, char** banned, int q, char** openings, int* result, int* strikes) {
    int cap = 1;
    for (int i = 0; i < n; i++) cap += strlen(banned[i]);
    int* child = (int*)malloc(sizeof(int) * cap * k);
    int* go = (int*)calloc(cap * k, sizeof(int));
    char* end = (char*)calloc(cap, 1);
    for (int i = 0; i < cap * k; i++) child[i] = -1;
    int m = 1;
    for (int i = 0; i < n; i++) {
        int s = 0;
        for (const char* p = banned[i]; *p; p++) {
            int x = *p - 'a';
            if (child[s * k + x] < 0) child[s * k + x] = m++;
            s = child[s * k + x];
        }
        end[s] = 1;
    }
    int* fail = (int*)calloc(m, sizeof(int));
    int* order = (int*)calloc(m, sizeof(int));
    int filled = 1;
    for (int i = 0; i < filled; i++) {
        int s = order[i];
        end[s] |= end[fail[s]];
        for (int x = 0; x < k; x++) {
            int t = child[s * k + x], back = s ? go[fail[s] * k + x] : 0;
            if (t < 0) go[s * k + x] = back;
            else {
                go[s * k + x] = t;
                fail[t] = back;
                order[filled++] = t;
            }
        }
    }
    int* head = (int*)malloc(sizeof(int) * m);
    int* next = (int*)malloc(sizeof(int) * m * k);
    for (int s = 0; s < m; s++) head[s] = -1;
    for (int s = 0; s < m; s++) {
        if (end[s]) continue;
        for (int x = 0; x < k; x++) {
            int t = go[s * k + x];
            next[s * k + x] = head[t];
            head[t] = s * k + x;
        }
    }
    int* state = (int*)calloc(m, sizeof(int));
    int* count = (int*)calloc(m, sizeof(int));
    int* left = (int*)malloc(sizeof(int) * m);
    int* line = (int*)malloc(sizeof(int) * m);
    int size = 0;
    for (int s = 0; s < m; s++) {
        left[s] = k;
        if (end[s]) {
            state[s] = 1;
            line[size++] = s;
        }
    }
    for (int i = 0; i < size; i++) {
        int t = line[i];
        for (int e = head[t]; e >= 0; e = next[e]) {
            int s = e / k;
            if (state[s] != 0) continue;
            if (state[t] < 0) {
                state[s] = 1;
            } else {
                if (--left[s] > 0) continue;
                state[s] = -1;
            }
            count[s] = count[t] + 1;
            line[size++] = s;
        }
    }
    for (int j = 0; j < q; j++) {
        int s = 0;
        if (strcmp(openings[j], "-") != 0)
            for (const char* p = openings[j]; *p; p++) s = go[s * k + *p - 'a'];
        result[j] = state[s];
        strikes[j] = count[s];
    }
}

int main(void) {
    int k, n, q;
    if (scanf("%d %d %d", &k, &n, &q) != 3) return 0;
    char** words = (char**)malloc(sizeof(char*) * (n + q));
    static char buffer[70000];
    for (int i = 0; i < n + q; i++) {
        if (scanf("%69999s", buffer) != 1) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    int* result = (int*)calloc(q, sizeof(int));
    int* strikes = (int*)calloc(q, sizeof(int));
    bell_duel(k, n, words, q, words + n, result, strikes);
    for (int j = 0; j < q; j++) {
        if (result[j] == 0) puts("DRAW");
        else printf("%s %d\n", result[j] > 0 ? "WIN" : "LOSE", strikes[j]);
    }
    return 0;
}
