#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char **names; int count; int cap; } GuestList;

void addGuest(GuestList *list, const char *name) {
    if (list->count == list->cap) {
        int cap = list->cap ? list->cap * 2 : 4;
        char **bigger = realloc(list->names, cap * sizeof *bigger);
        if (!bigger) exit(1);
        list->names = bigger;
        list->cap = cap;
    }
    char *copy = malloc(strlen(name) + 1);
    if (!copy) exit(1);
    strcpy(copy, name);
    list->names[list->count++] = copy;
}

int removeGuest(GuestList *list, const char *name) {
    int found = 0;
    for (int i = 0; i < list->count; i++) {
        if (strcmp(list->names[i], name) == 0) {
            free(list->names[i]);
            for (int j = i; j + 1 < list->count; j++) list->names[j] = list->names[j + 1];
            list->count--;
            i--;
            found = 1;
        }
    }
    return found;
}

void freeGuests(GuestList *list) {
    for (int i = 0; i < list->count; i++) free(list->names[i]);
    free(list->names);
    list->names = NULL;
    list->count = 0;
    list->cap = 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    GuestList list = {NULL, 0, 0};
    char cmd[16], name[64];
    while (q--) {
        if (scanf("%15s", cmd) != 1) break;
        if (strcmp(cmd, "count") == 0) {
            printf("%d\n", list.count);
        } else if (strcmp(cmd, "show") == 0) {
            int k;
            if (scanf("%d", &k) != 1) break;
            printf("%s\n", k >= 1 && k <= list.count ? list.names[k - 1] : "none");
        } else {
            if (scanf("%63s", name) != 1) break;
            if (cmd[0] == 'a') addGuest(&list, name);
            else printf("%s\n", removeGuest(&list, name) ? "yes" : "no");
            memset(name, '#', 63);
            name[63] = '\0';
        }
    }
    printf("list\n");
    for (int i = 0; i < list.count; i++) printf("%s\n", list.names[i]);
    freeGuests(&list);
    return 0;
}
