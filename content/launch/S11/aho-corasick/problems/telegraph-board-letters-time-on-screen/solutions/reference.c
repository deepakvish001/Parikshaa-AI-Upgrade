#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void screen_time(const char* keys, int m, char** words, long long* total) {
    int cap = 1;
    for (int i = 0; i < m; i++) cap += strlen(words[i]);
    int* go = (int*)calloc((size_t)26 * cap, sizeof(int));
    int* ends = (int*)malloc(m * sizeof(int));
    int size = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (const char* p = words[i]; *p; p++) {
            int slot = 26 * u + *p - 'a';
            if (!go[slot]) go[slot] = size++;
            u = go[slot];
        }
        ends[i] = u;
    }
    int* fail = (int*)calloc(size, sizeof(int));
    int* order = (int*)calloc(size, sizeof(int));
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        for (int c = 0; c < 26; c++) {
            int v = go[26 * u + c];
            if (v) {
                fail[v] = u ? go[26 * fail[u] + c] : 0;
                order[tail++] = v;
            } else if (u) {
                go[26 * u + c] = go[26 * fail[u] + c];
            }
        }
    }
    long long* lived = (long long*)calloc(size, sizeof(long long));
    int n = strlen(keys);
    int* board = (int*)calloc(n + 1, sizeof(int));
    int* born = (int*)calloc(n + 1, sizeof(int));
    int top = 0;
    for (int t = 0; t < n; t++) {
        if (keys[t] == '<') {
            if (top > 0) {
                lived[board[top]] += t - born[top];
                top--;
            }
        } else {
            board[top + 1] = go[26 * board[top] + keys[t] - 'a'];
            born[++top] = t;
        }
    }
    for (int i = 1; i <= top; i++) lived[board[i]] += n - born[i];
    for (int i = size - 1; i > 0; i--) lived[fail[order[i]]] += lived[order[i]];
    for (int i = 0; i < m; i++) total[i] = lived[ends[i]];
}

static char keys[100005], buffer[100005];

int main(void) {
    int n, m;
    if (scanf("%d %d %100000s", &n, &m, keys) != 3) return 0;
    char** words = (char**)malloc(m * sizeof(char*));
    for (int i = 0; i < m; i++) {
        if (scanf("%100000s", buffer) != 1) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    long long* total = (long long*)malloc(m * sizeof(long long));
    screen_time(keys, m, words, total);
    for (int i = 0; i < m; i++) printf("%lld ", total[i]);
    printf("\n");
    return 0;
}
