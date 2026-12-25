#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[100005];
static int secret_room = 1, used = 0, limit_q = 0;

int ask(int v) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int a = v, b = secret_room, steps = 0;
    while (a != b) {
        if (a > b) a = up[a];
        else b = up[b];
        steps++;
    }
    return steps;
}

int find_room(int n, const int* parent) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d %d", &n, &secret_room) != 2) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &up[i]) != 1) return 0;
    limit_q = 32 - __builtin_clz(n);
    printf("%d\n", find_room(n, up));
    return 0;
}
