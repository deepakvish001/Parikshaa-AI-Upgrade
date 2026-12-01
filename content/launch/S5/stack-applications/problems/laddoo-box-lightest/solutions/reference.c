#include <stdio.h>
#include <string.h>

/* Three parallel stacks on arrays, one entry per box (index 0 is the bottom box):
   wts[i] = the weight of box i, mins[i] = the lightest weight among boxes 0..i,
   cnts[i] = how many of boxes 0..i have that lightest weight. sz = number of boxes. */
static int wts[50000], mins[50000], cnts[50000];
static int sz = 0;

void add_box(int w) {
    int mn, cnt;
    if (sz == 0 || w < mins[sz - 1]) { mn = w; cnt = 1; }
    else if (w == mins[sz - 1]) { mn = w; cnt = cnts[sz - 1] + 1; }
    else { mn = mins[sz - 1]; cnt = cnts[sz - 1]; }
    wts[sz] = w;
    mins[sz] = mn;
    cnts[sz] = cnt;
    sz++;
}

int sell_box(void) {
    if (sz == 0) return -1;
    sz--;
    return wts[sz];
}

/* Writes the lightest weight and its count; returns 0 for an empty pile, 1 otherwise. */
int lightest(int *mn, int *cnt) {
    if (sz == 0) return 0;
    *mn = mins[sz - 1];
    *cnt = cnts[sz - 1];
    return 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char cmd[8];
    while (q--) {
        scanf("%7s", cmd);
        if (strcmp(cmd, "add") == 0) {
            int w;
            scanf("%d", &w);
            add_box(w);
        } else if (strcmp(cmd, "sell") == 0) {
            int w = sell_box();
            if (w == -1) puts("EMPTY");
            else printf("%d\n", w);
        } else {
            int mn, cnt;
            if (lightest(&mn, &cnt)) printf("%d %d\n", mn, cnt);
            else puts("EMPTY");
        }
    }
    return 0;
}
