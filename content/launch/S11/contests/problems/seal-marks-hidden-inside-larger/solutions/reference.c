#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into result[k] the number of circles of words[k] that are left. */
void seen_stamps(const char* s, int n, char** words, int* result) {
    int cap = 1;
    int* size = (int*)calloc(n, sizeof(int));
    for (int k = 0; k < n; k++) {
        size[k] = strlen(words[k]);
        cap += size[k];
    }
    int (*go)[26] = calloc(cap, sizeof(*go));
    int* own = (int*)malloc(cap * sizeof(int));
    int* fail = (int*)calloc(cap, sizeof(int));
    int* order = (int*)calloc(cap, sizeof(int));
    for (int v = 0; v < cap; v++) own[v] = -1;
    int count = 1;
    for (int k = 0; k < n; k++) {
        int v = 0;
        for (int i = 0; i < size[k]; i++) {
            int c = words[k][i] - 'a';
            if (!go[v][c]) go[v][c] = count++;
            v = go[v][c];
        }
        own[v] = k;
        result[k] = 0;
    }
    int tail = 0;
    for (int c = 0; c < 26; c++)
        if (go[0][c]) order[tail++] = go[0][c];
    for (int h = 0; h < tail; h++) {
        int v = order[h];
        if (own[v] < 0) own[v] = own[fail[v]];
        for (int c = 0; c < 26; c++) {
            int u = go[v][c];
            if (u) {
                fail[u] = go[fail[v]][c];
                order[tail++] = u;
            } else {
                go[v][c] = go[fail[v]][c];
            }
        }
    }
    int m = strlen(s), state = 0;
    int* found = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        state = go[state][s[i] - 'a'];
        found[i] = own[state];
    }
    int left = m;
    for (int i = m - 1; i >= 0; i--) {
        int k = found[i];
        if (k >= 0 && i - size[k] + 1 < left) {
            left = i - size[k] + 1;
            result[k]++;
        }
    }
    free(found); free(order); free(fail); free(own); free(go); free(size);
}

int main(void) {
    static char s[200005], w[200005];
    int n;
    if (scanf("%200001s %d", s, &n) != 2) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        if (scanf("%200001s", w) != 1) return 0;
        words[i] = strcpy((char*)malloc(strlen(w) + 1), w);
    }
    int* result = (int*)calloc(n, sizeof(int));
    seen_stamps(s, n, words, result);
    for (int i = 0; i < n; i++) printf("%d ", result[i]);
    printf("\n");
    return 0;
}
