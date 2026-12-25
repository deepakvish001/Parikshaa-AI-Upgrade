#include <stdio.h>

struct view { const int *p; int len; };

struct view clip(struct view v, int from, int count) {
    // TODO: your code here
    return v;
}
int heaviest(struct view v) {
    // TODO: your code here
    return 0;
}

int main(void) {
    static int w[1000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &w[i]) != 1) return 0;
    struct view cur = {w, n};
    while (q--) {
        char op;
        if (scanf(" %c", &op) != 1) return 0;
        if (op == 'R') {
            cur.p = w;
            cur.len = n;
        } else {
            int from, count;
            if (scanf("%d %d", &from, &count) != 2) return 0;
            cur = clip(cur, from, count);
        }
        int start = 0;
        while (start <= n && w + start != cur.p) start++;
        if (start > n || cur.len < 0 || cur.len > n - start) {
            printf("the view left the row\n");
            return 0;
        }
        printf("%d %d %d\n", start, cur.len, heaviest(cur));
    }
    return 0;
}
