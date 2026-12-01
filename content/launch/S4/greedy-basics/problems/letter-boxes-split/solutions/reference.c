#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    /* last[c] = the last position where letter c appears */
    int last[26] = {0};
    for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
    int sizes[26], k = 0;   /* each letter lives in 1 part, so there are at most 26 parts */
    int start = 0, reach = 0;
    for (int i = 0; i < n; i++) {
        if (last[s[i] - 'a'] > reach) reach = last[s[i] - 'a'];
        if (i == reach) {
            sizes[k++] = reach - start + 1;
            start = i + 1;
        }
    }
    printf("%d\n", k);
    for (int j = 0; j < k; j++) printf(j ? " %d" : "%d", sizes[j]);
    printf("\n");
    free(s);
    return 0;
}
