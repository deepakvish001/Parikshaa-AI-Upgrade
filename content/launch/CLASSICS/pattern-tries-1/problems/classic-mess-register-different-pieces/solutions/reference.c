#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[500505][26];

/* Return the number of different non-empty pieces of s. */
int count_pieces(const char* s) {
    int n = strlen(s);
    int used = 1;
    for (int start = 0; start < n; start++) {
        int node = 0;
        for (int end = start; end < n; end++) {
            int c = s[end] - 'a';
            if (!child[node][c]) child[node][c] = used++;
            node = child[node][c];
        }
    }
    return used - 1;
}

int main(void) {
    static char s[1005];
    if (scanf("%1000s", s) != 1) return 0;
    printf("%d\n", count_pieces(s));
    return 0;
}
