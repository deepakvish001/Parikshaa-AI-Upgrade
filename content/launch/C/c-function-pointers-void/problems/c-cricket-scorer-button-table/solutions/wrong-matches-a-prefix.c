#include <stdio.h>
#include <string.h>

struct Button {
    const char *name;
    int (*apply)(int score, int x);
};

static int run(int score, int x) {
    int s = score + x;
    return s > 1000000 ? 1000000 : s;
}

static int undo(int score, int x) {
    return score > x ? score - x : 0;
}

static int boost(int score, int x) {
    long long s = (long long)score * x;
    return s > 1000000 ? 1000000 : (int)s;
}

static int best(int score, int x) {
    return score > x ? score : x;
}

const struct Button buttons[] = {
    {"run", run}, {"undo", undo}, {"boost", boost}, {"best", best}, {NULL, NULL}
};

const struct Button *findButton(const char *name) {
    for (const struct Button *b = buttons; b->name != NULL; b++) {
        if (strncmp(b->name, name, strlen(b->name)) == 0) return b;
    }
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
