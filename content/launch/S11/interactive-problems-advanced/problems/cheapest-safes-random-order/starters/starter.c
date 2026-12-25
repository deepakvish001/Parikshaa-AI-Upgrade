#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int strength[80005];
static long long used = 0, limit_q = 0;

int ask(int i, int c) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    return c >= strength[i - 1];
}

void cheapest_safes(int m, int k, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < k; i++) answer[i] = 0;
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    for (int i = 0; i < m; i++) if (scanf("%d", &strength[i]) != 1) return 0;
    limit_q = m + 40000LL;
    int answer[52];
    cheapest_safes(m, k, answer);
    for (int i = 0; i < k; i++) printf("%d%c", answer[i], i + 1 == k ? '\n' : ' ');
    return 0;
}
