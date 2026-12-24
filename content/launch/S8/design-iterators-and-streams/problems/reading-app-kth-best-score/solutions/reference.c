#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int k, n; int* h; } Prize;

Prize* prize_new(int k) {
    Prize* s = (Prize*)calloc(1, sizeof(Prize));
    s->k = k;
    s->h = (int*)malloc((k + 1) * sizeof(int));
    return s;
}

static void sink(Prize* s) {
    int i = 0;
    while (2 * i + 1 < s->n) {
        int c = 2 * i + 1;
        if (c + 1 < s->n && s->h[c + 1] < s->h[c]) c++;
        if (s->h[i] <= s->h[c]) break;
        int t = s->h[i];
        s->h[i] = s->h[c];
        s->h[c] = t;
        i = c;
    }
}

int prize_add(Prize* s, int p) {
    if (s->n < s->k) {
        int i = s->n++;
        while (i > 0 && s->h[(i - 1) / 2] > p) {
            s->h[i] = s->h[(i - 1) / 2];
            i = (i - 1) / 2;
        }
        s->h[i] = p;
    } else if (p > s->h[0]) {
        s->h[0] = p;
        sink(s);
    }
    return s->n == s->k ? s->h[0] : -1;
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    Prize* s = prize_new(k);
    while (q--) {
        int p;
        scanf("%d", &p);
        printf("%d\n", prize_add(s, p));
    }
    return 0;
}
