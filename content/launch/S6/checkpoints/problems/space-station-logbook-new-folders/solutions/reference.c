#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int next[27];
} Node;

/* Writes one count for each path into out. */
void new_folders(int n, char** paths, int* out) {
    int cap = 2, size = 1;
    for (int i = 0; i < n; i++) cap += (int)strlen(paths[i]) + 1;
    Node* t = (Node*)calloc(cap, sizeof(Node));
    for (int k = 0; k < n; k++) {
        const char* s = paths[k];
        int len = (int)strlen(s), at = 0;
        out[k] = 0;
        for (int i = 0; i <= len; i++) {
            int mark = i == len || s[i] == '/';
            int c = mark ? 26 : s[i] - 'a';
            if (!t[at].next[c]) {
                t[at].next[c] = size++;
                if (mark) out[k]++;
            }
            at = t[at].next[c];
        }
    }
    free(t);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** paths = (char**)malloc(n * sizeof(char*));
    char buf[128];
    for (int i = 0; i < n; i++) {
        scanf("%127s", buf);
        paths[i] = (char*)malloc(strlen(buf) + 1);
        strcpy(paths[i], buf);
    }
    int* out = (int*)malloc(n * sizeof(int));
    new_folders(n, paths, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
