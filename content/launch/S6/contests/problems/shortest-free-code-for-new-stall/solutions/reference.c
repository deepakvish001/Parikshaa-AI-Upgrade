#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* codes are strings over the first k letters. Returns the new code, or "-". */
char* free_code(int n, int k, char** codes) {
    int total = 1;
    for (int i = 0; i < n; i++) total += strlen(codes[i]);
    int* children = (int*)calloc((size_t)total * 26, sizeof(int));
    char* ends = (char*)calloc(total, 1);
    int nodes = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (char* p = codes[i]; *p; p++) {
            int c = *p - 'a';
            if (!children[node * 26 + c]) children[node * 26 + c] = nodes++;
            node = children[node * 26 + c];
        }
        ends[node] = 1;
    }
    int* queued = (int*)calloc(total, sizeof(int));
    int* from = (int*)calloc(total, sizeof(int));
    char* letter = (char*)calloc(total, 1);
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int node = queued[head];
        for (int c = 0; c < k; c++) {
            int child = children[node * 26 + c];
            if (!child) {
                char* path = (char*)calloc(total + 2, 1);
                int length = 0;
                path[length++] = 'a' + c;
                for (int at = head; at > 0; at = from[at]) path[length++] = letter[at];
                for (int i = 0, j = length - 1; i < j; i++, j--) {
                    char t = path[i];
                    path[i] = path[j];
                    path[j] = t;
                }
                return path;
            }
            if (!ends[child]) {
                queued[tail] = child;
                from[tail] = head;
                letter[tail++] = 'a' + c;
            }
        }
    }
    return "-";
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char** codes = (char**)malloc(n * sizeof(char*));
    static char buffer[200005];
    for (int i = 0; i < n; i++) {
        scanf("%200004s", buffer);
        codes[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(codes[i], buffer);
    }
    printf("%s\n", free_code(n, k, codes));
    return 0;
}
