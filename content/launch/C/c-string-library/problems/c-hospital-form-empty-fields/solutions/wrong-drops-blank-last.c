#include <stdint.h>
#include <stdio.h>
#include <string.h>

int split_fields(char *line, char *field[]) {
    int k = 0;
    char *start = line;
    char *bar;
    while ((bar = strchr(start, '|')) != NULL) {
        *bar = '\0';
        field[k++] = start;
        start = bar + 1;
    }
    if (*start != '\0')
        field[k++] = start;
    return k;
}

static char text[200100];
static char *field[200100];

int main(void) {
    int q;
    if (scanf("%d ", &q) != 1) return 0;
    while (q--) {
        if (!fgets(text, sizeof text, stdin)) break;
        text[strcspn(text, "\r\n")] = '\0';
        size_t n = strlen(text);
        if (n < 2) break;
        text[n - 1] = '\0';
        char *line = text + 1;
        int k = split_fields(line, field);
        printf("%d ", k);
        for (int i = 0; i < k; i++) {
            uintptr_t at = (uintptr_t)field[i];
            if (at < (uintptr_t)line || at > (uintptr_t)(line + n - 2)) {
                printf("[not inside line]");
                continue;
            }
            printf("[%s]", field[i]);
        }
        printf("\n");
    }
    return 0;
}
