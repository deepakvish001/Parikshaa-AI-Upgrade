#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Write read_line here.
char *read_line(void) { return NULL; }

int main(void) {
    char *prev = NULL, *best = NULL, *s;
    size_t best_len = 0;
    int count = 0;
    while ((s = read_line()) != NULL) {
        if (strcmp(s, ".") == 0) {
            free(s);
            break;
        }
        size_t n = strlen(s);
        int same = prev != NULL && strcmp(prev, s) == 0;
        printf("%zu %c %c %s\n", n, n ? s[0] : '-', n ? s[n - 1] : '-', same ? "same" : "new");
        if (best == NULL || n > best_len) {
            free(best);
            best = malloc(n + 1);
            memcpy(best, s, n + 1);
            best_len = n;
        }
        free(prev);
        prev = s;
        count++;
    }
    printf("%d\n", count);
    if (count > 0) printf("%s\n", best_len ? best : "-");
    free(prev);
    free(best);
    return 0;
}
