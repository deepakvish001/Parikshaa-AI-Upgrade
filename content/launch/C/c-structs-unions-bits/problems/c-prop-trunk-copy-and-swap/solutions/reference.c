#include <stdio.h>
#include <string.h>

typedef struct {
    char *label;
    int w[4];
} Kit;

void copyKit(Kit *dst, const Kit *src) {
    if (dst == src) return;
    strcpy(dst->label, src->label);
    for (int i = 0; i < 4; i++) dst->w[i] = src->w[i];
}

void swapKits(Kit *a, Kit *b) {
    Kit t = *a;
    *a = *b;
    *b = t;
}

static char names[500][21];
static Kit kits[500];

static void show(const Kit *k) {
    printf("%s %d %d %d %d\n", k->label, k->w[0], k->w[1], k->w[2], k->w[3]);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) {
        kits[i].label = names[i];
        scanf("%20s", kits[i].label);
        for (int k = 0; k < 4; k++) scanf("%d", &kits[i].w[k]);
    }
    while (q--) {
        char c;
        int i, j, k, v;
        scanf(" %c %d", &c, &i);
        if (c == 'C') {
            scanf("%d", &j);
            copyKit(&kits[j - 1], &kits[i - 1]);
        } else if (c == 'S') {
            scanf("%d", &j);
            swapKits(&kits[i - 1], &kits[j - 1]);
        } else if (c == 'R') {
            scanf("%20s", kits[i - 1].label);
        } else if (c == 'W') {
            scanf("%d %d", &k, &v);
            kits[i - 1].w[k - 1] = v;
        } else {
            show(&kits[i - 1]);
        }
    }
    for (int i = 0; i < n; i++) show(&kits[i]);
    return 0;
}
