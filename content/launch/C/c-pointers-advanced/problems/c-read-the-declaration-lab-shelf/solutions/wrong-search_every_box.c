#include <stdio.h>

void tie_tag(int *tag[], int t, int (*shelf)[5], int s, int b) {
    tag[t] = &shelf[s][b];
}

int shelf_of(int (*shelf)[5], int n, const int *box) {
    for (int s = 0; s < n; s++)
        for (int b = 0; b < 5; b++)
            if (&shelf[s][b] == box) return s;
    return 0;
}

int shelf_total(int (*one)[5]) {
    int total = 0;
    for (int b = 0; b < 5; b++) total += (*one)[b];
    return total;
}

int main(void) {
    static int shelf[20001][5];
    int *tag[20] = {0};
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int s = 0; s < n; s++)
        for (int b = 0; b < 5; b++) scanf("%d", &shelf[s][b]);
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int kind, t, s, b, v;
        scanf("%d %d", &kind, &t);
        t--;
        if (kind == 1) {
            scanf("%d %d", &s, &b);
            tie_tag(tag, t, shelf, s - 1, b - 1);
        } else if (kind == 2) {
            scanf("%d", &v);
            if (tag[t] == NULL) puts("none");
            else *tag[t] += v;
        } else if (tag[t] == NULL) {
            puts("none");
        } else {
            s = shelf_of(shelf, n, tag[t]);
            printf("%d %d %d\n", s + 1, *tag[t], shelf_total(shelf + s));
        }
    }
    printf("%d\n", q);
    return 0;
}
