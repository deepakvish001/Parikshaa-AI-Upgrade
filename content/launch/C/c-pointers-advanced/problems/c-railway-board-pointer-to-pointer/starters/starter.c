#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WIDTH 12

void swap_trains(char **a, char **b) {
    // TODO: your code here
}
void watch(char ***screen, char **platform) {
    // TODO: your code here
}
void swap_screens(char ***a, char ***b) {
    // TODO: your code here
}
void sort_index(char ***index, int n) {
    // TODO: your code here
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
