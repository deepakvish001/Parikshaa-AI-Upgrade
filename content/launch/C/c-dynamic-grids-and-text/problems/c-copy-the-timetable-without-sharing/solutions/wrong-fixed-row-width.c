#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char **copyTimetable(char **rows, int n) {
    char **copy = malloc(n * sizeof *copy);
    if (!copy) exit(1);
    for (int i = 0; i < n; i++) {
        copy[i] = malloc(9);
        if (!copy[i]) exit(1);
        strncpy(copy[i], rows[i], 8);
        copy[i][8] = '\0';
    }
    return copy;
}

void freeTimetable(char **rows, int n) {
    for (int i = 0; i < n; i++) free(rows[i]);
    free(rows);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char **first = malloc(n * sizeof *first);
    char word[128];
    for (int i = 0; i < n; i++) {
        if (scanf("%127s", word) != 1) return 0;
        first[i] = malloc(strlen(word) + 1);
        strcpy(first[i], word);
    }
    char **copy = copyTimetable(first, n);
    while (q--) {
        char cmd[8];
        int i, x;
        if (scanf("%7s %d %d", cmd, &i, &x) != 3) break;
        i--;
        if (strcmp(cmd, "swap") == 0) {
            char *t = copy[i];
            copy[i] = copy[x - 1];
            copy[x - 1] = t;
        } else if (strcmp(cmd, "cut") == 0) {
            if (x < (int)strlen(copy[i])) copy[i][x] = '\0';
        } else {
            char c;
            if (scanf(" %c", &c) != 1) break;
            char **table = cmd[0] == 's' ? copy : first;
            if (x - 1 < (int)strlen(table[i])) table[i][x - 1] = c;
        }
    }
    printf("old\n");
    for (int i = 0; i < n; i++) printf("%s\n", first[i]);
    printf("new\n");
    for (int i = 0; i < n; i++) printf("%s\n", copy[i]);
    freeTimetable(copy, n);
    freeTimetable(first, n);
    return 0;
}
