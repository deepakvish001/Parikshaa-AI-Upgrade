#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[100005][26];
static char is_end[100005];

/* Cut every word (in place) down to the shortest code it begins with. */
void shorten_words(int m, char** codes, int n, char** words) {
    int used = 1;
    for (int k = 0; k < m; k++) {
        int node = 0;
        for (const char* p = codes[k]; *p; p++) {
            int c = *p - 'a';
            if (!child[node][c]) child[node][c] = used++;
            node = child[node][c];
        }
        is_end[node] = 1;
    }
    for (int w = 0; w < n; w++) {
        int node = 0;
        for (int i = 0; words[w][i]; i++) {
            node = child[node][words[w][i] - 'a'];
            if (!node) break;
            if (is_end[node]) {
                words[w][i + 1] = '\0';
                break;
            }
        }
    }
}

static char text[500000];
static char buffer[200005];

int main(void) {
    int used = 0;
    int m;
    if (scanf("%d", &m) != 1) return 0;
    char** codes = (char**)malloc(m * sizeof(char*));
    for (int i = 0; i < m; i++) {
        if (scanf("%200004s", buffer) != 1) return 0;
        codes[i] = text + used;
        strcpy(codes[i], buffer);
        used += strlen(buffer) + 1;
    }
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        if (scanf("%200004s", buffer) != 1) return 0;
        words[i] = text + used;
        strcpy(words[i], buffer);
        used += strlen(buffer) + 1;
    }
    shorten_words(m, codes, n, words);
    for (int i = 0; i < n; i++) printf("%s%s", i ? " " : "", words[i]);
    printf("\n");
    free(codes);
    free(words);
    return 0;
}
