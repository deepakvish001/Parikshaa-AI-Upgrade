#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many first letters of words[0] every word starts with. */
int common_start(int n, char** words) {
    const char* first = words[0];
    int keep = (int)strlen(first);
    for (int i = 1; i < n; i++) {
        int same = 0;
        while (same < keep && words[i][same] == first[same]) same++;
        keep = same;
    }
    return keep;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    char* buffer = (char*)malloc(500005);
    for (int i = 0; i < n; i++) {
        if (scanf("%500000s", buffer) != 1) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    int keep = common_start(n, words);
    if (keep == 0) puts("NONE");
    else printf("%.*s\n", keep, words[0]);
    return 0;
}
