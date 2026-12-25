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
    static int order[80005];
    int value[52], who[52], size = 0;
    unsigned int state = 2463534242u;
    for (int i = 0; i < m; i++) order[i] = i + 1;
    for (int i = m - 1; i > 0; i--) {
        state ^= state << 13;
        state ^= state >> 17;
        state ^= state << 5;
        int j = state % (i + 1);
        int t = order[i];
        order[i] = order[j];
        order[j] = t;
    }
    for (int at_order = 0; at_order < m; at_order++) {
        int i = order[at_order];
        int cap = 1000000000;
        if (size == k) {
            cap = i < who[k - 1] ? value[k - 1] : value[k - 1] - 1;
            if (cap < 1 || !ask(i, cap)) continue;
        }
        int lo = 1, hi = cap;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ask(i, mid)) hi = mid;
            else lo = mid + 1;
        }
        int at = size < k ? size : k;
        while (at > 0 && (value[at - 1] > lo || (value[at - 1] == lo && who[at - 1] > i))) {
            value[at] = value[at - 1];
            who[at] = who[at - 1];
            at--;
        }
        value[at] = lo;
        who[at] = i;
        if (size < k) size++;
    }
    for (int i = 0; i < k; i++) answer[i] = who[i];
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
