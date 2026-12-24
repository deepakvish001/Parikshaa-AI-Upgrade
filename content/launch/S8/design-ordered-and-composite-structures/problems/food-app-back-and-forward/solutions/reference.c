#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int pages[50005];
    int at, last;
} Trail;

Trail* trail_new(int home) {
    Trail* t = (Trail*)calloc(1, sizeof(Trail));
    t->pages[0] = home;
    return t;
}

int visit(Trail* t, int page) {
    if (page != t->pages[t->at]) {
        t->pages[++t->at] = page;
        t->last = t->at;
    }
    return t->pages[t->at];
}

int go_back(Trail* t, int steps) {
    t->at = steps > t->at ? 0 : t->at - steps;
    return t->pages[t->at];
}

int go_forward(Trail* t, int steps) {
    t->at = steps > t->last - t->at ? t->last : t->at + steps;
    return t->pages[t->at];
}

int main(void) {
    int q, home, x;
    char op;
    if (scanf("%d %d", &q, &home) != 2) return 0;
    Trail* t = trail_new(home);
    while (q-- && scanf(" %c %d", &op, &x) == 2)
        printf("%d\n", op == 'V' ? visit(t, x) : op == 'B' ? go_back(t, x) : go_forward(t, x));
    return 0;
}
