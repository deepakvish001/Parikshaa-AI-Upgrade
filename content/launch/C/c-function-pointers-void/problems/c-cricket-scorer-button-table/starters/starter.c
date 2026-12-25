#include <stdio.h>
#include <string.h>

struct Button {
    const char *name;
    int (*apply)(int score, int x);
};

// write the four functions, the array buttons (ended by {NULL, NULL}) and findButton
const struct Button buttons[] = {{NULL, NULL}};
const struct Button *findButton(const char *name) {
    return NULL;
}

int main(void) {
    int q, score = 0;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; buttons[i].name != NULL; i++) printf("%s%s", i ? " " : "", buttons[i].name);
    printf("\n");
    while (q--) {
        char name[16];
        int x;
        scanf("%15s %d", name, &x);
        const struct Button *b = findButton(name);
        if (b == NULL) {
            printf("?\n");
        } else {
            score = b->apply(score, x);
            printf("%d\n", score);
        }
    }
    return 0;
}
