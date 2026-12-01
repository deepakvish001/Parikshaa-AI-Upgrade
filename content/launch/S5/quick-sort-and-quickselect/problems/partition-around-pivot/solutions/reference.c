#include <stdio.h>
#include <stdlib.h>

/* Split a around the value x: first every card < x, then every card == x, then every card > x.
   Inside each group the cards keep the order they had in a (a stable split). Two passes write
   straight into res: the less group starts at 0, the equal group at cnt[0], the greater at cnt[0] + cnt[1]. */
void stable_three_way(const int *a, int n, int x, int *res, int *cnt) {
    cnt[0] = cnt[1] = cnt[2] = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < x) cnt[0]++;
        else if (a[i] == x) cnt[1]++;
        else cnt[2]++;
    }
    int pl = 0, pe = cnt[0], pg = cnt[0] + cnt[1];
    for (int i = 0; i < n; i++) {
        if (a[i] < x) res[pl++] = a[i];
        else if (a[i] == x) res[pe++] = a[i];
        else res[pg++] = a[i];
    }
}

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    int *a = malloc(sizeof(int) * n), *res = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int cnt[3];
    stable_three_way(a, n, x, res, cnt);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", res[i]);
    printf("\n%d %d %d\n", cnt[0], cnt[1], cnt[2]);
    free(a);
    free(res);
    return 0;
}
