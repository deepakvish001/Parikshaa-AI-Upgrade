#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the letters in the order of the language into order (room for 27), or "-1". */
void script_order(int n, char** words, char* order) {
    int seen[26] = {0}, done[26] = {0}, waiting[26] = {0};
    int before[26][26] = {{0}};
    int total = 0, size = 0;
    for (int i = 0; i < n; i++)
        for (const char* p = words[i]; *p; p++)
            if (!seen[*p - 'a']) {
                seen[*p - 'a'] = 1;
                total++;
            }
    for (int i = 1; i < n; i++) {
        const char* a = words[i - 1];
        const char* b = words[i];
        while (*a && *a == *b) {
            a++;
            b++;
        }
        if (*a && *b) {
            int x = *a - 'a', y = *b - 'a';
            if (!before[x][y]) {
                before[x][y] = 1;
                waiting[y]++;
            }
        } else if (*a) {
            strcpy(order, "-1");
            return;
        }
    }
    for (;;) {
        int c = 0;
        while (c < 26 && (!seen[c] || done[c] || waiting[c] > 0)) c++;
        if (c == 26) break;
        done[c] = 1;
        order[size++] = (char)('a' + c);
        for (int d = 0; d < 26; d++)
            if (before[c][d]) waiting[d]--;
    }
    order[size] = '\0';
    if (size != total) strcpy(order, "-1");
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    char buffer[128];
    for (int i = 0; i < n; i++) {
        if (scanf("%127s", buffer) != 1) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    char order[32];
    script_order(n, words, order);
    printf("%s\n", order);
    for (int i = 0; i < n; i++) free(words[i]);
    free(words);
    return 0;
}
