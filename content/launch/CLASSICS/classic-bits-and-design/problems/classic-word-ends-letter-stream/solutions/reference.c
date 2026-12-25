#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* words has w codes; write one '0' or '1' for each letter of stream into marks and end it with 0. */
void stream_hits(int w, char words[][51], const char* stream, char* marks) {
    static int child[100001][26];
    static char ends[100001];
    int used = 1;
    for (int k = 0; k < w; k++) {
        int node = 0;
        for (int i = (int)strlen(words[k]) - 1; i >= 0; i--) {
            int c = words[k][i] - 'a';
            if (!child[node][c]) child[node][c] = used++;
            node = child[node][c];
        }
        ends[node] = 1;
    }
    int n = (int)strlen(stream);
    for (int i = 0; i < n; i++) {
        int node = 0;
        marks[i] = '0';
        for (int j = i; j >= 0; j--) {
            node = child[node][stream[j] - 'a'];
            if (!node) break;
            if (ends[node]) { marks[i] = '1'; break; }
        }
    }
    marks[n] = 0;
}

int main(void) {
    static char words[20000][51], stream[100001], marks[100001];
    int w;
    if (scanf("%d", &w) != 1) return 0;
    for (int i = 0; i < w; i++) scanf("%50s", words[i]);
    scanf("%100000s", stream);
    stream_hits(w, words, stream, marks);
    printf("%s\n", marks);
    return 0;
}
