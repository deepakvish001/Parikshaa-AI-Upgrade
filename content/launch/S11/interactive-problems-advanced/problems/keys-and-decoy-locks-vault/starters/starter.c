#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int key_size[20005], lock_size[40005];
static long long used = 0, limit_q = 0;

int ask(int i, int j) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int a = key_size[i - 1], b = lock_size[j - 1];
    return (a > b) - (a < b);
}


void match_keys(int n, int m, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) answer[i] = 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &key_size[i]) != 1) return 0;
    for (int j = 0; j < m; j++) if (scanf("%d", &lock_size[j]) != 1) return 0;
    int bits = 32 - __builtin_clz(n);
    limit_q = 3LL * (n + m) * bits;
    static int answer[20005];
    match_keys(n, m, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
