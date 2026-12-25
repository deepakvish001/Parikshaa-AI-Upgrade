#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int names[100005];
static long long used = 0, limit_q = 0;

int same(int i, int j) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    return names[i - 1] == names[j - 1];
}

int find_tip(int n) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &names[i]) != 1) return 0;
    limit_q = 3LL * n / 2;
    int tip = find_tip(n);
    if (tip == -1) puts("-1");
    else if (tip >= 1 && tip <= n) printf("%d\n", names[tip - 1]);
    else puts("no such tip");
    return 0;
}
