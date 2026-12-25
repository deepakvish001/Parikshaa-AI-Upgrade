#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WIDTH 12

void swap_trains(char **a, char **b) {
    char *t = *a;
    *a = *b;
    *b = t;
}

void watch(char ***screen, char **platform) {
    *screen = platform;
}

void swap_screens(char ***a, char ***b) {
    char **t = *a;
    *a = *b;
    *b = t;
}

static int by_name(const void *x, const void *y) {
    char **a = *(char **const *)x;
    char **b = *(char **const *)y;
    int c = strcmp(*a, *b);
    if (c != 0) return c;
    return (a > b) - (a < b);
}

void sort_index(char ***index, int n) {
    for (int pass = 0; pass + 1 < n; pass++)
        for (int i = 0; i + 1 < n - pass; i++)
            if (by_name(&index[i], &index[i + 1]) > 0) {
                char **t = index[i];
                index[i] = index[i + 1];
                index[i + 1] = t;
            }
}

static void show(char **slot, char **platform, const char *cards) {
    printf("%d %s %d\n", (int)(slot - platform) + 1, *slot, (int)((*slot - cards) / WIDTH) + 1);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char *cards = malloc((size_t)n * WIDTH);
    char **platform = malloc((size_t)n * sizeof *platform);
    char ***screen = malloc((size_t)n * sizeof *screen);
    char ***index = malloc((size_t)n * sizeof *index);
    for (int i = 0; i < n; i++) {
        if (scanf("%8s", cards + i * WIDTH) != 1) return 0;
        platform[i] = cards + i * WIDTH;
        screen[i] = &platform[i];
        index[i] = &platform[i];
    }
    while (q-- > 0) {
        char op;
        int a, b;
        if (scanf(" %c", &op) != 1) return 0;
        if (op == 'A') {
            sort_index(index, n);
            continue;
        }
        if (scanf("%d", &a) != 1) return 0;
        a--;
        if (op == 'S' || op == 'I') {
            show(op == 'S' ? screen[a] : index[a], platform, cards);
            continue;
        }
        if (scanf("%d", &b) != 1) return 0;
        b--;
        if (op == 'B') swap_trains(&platform[a], &platform[b]);
        else if (op == 'P') watch(&screen[a], &platform[b]);
        else swap_screens(&screen[a], &screen[b]);
    }
    free(index);
    free(screen);
    free(platform);
    free(cards);
    return 0;
}
