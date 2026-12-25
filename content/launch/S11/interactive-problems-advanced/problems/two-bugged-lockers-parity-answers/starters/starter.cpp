#include <bits/stdc++.h>
using namespace std;

static int hidden[2];
static int used = 0, limitQ = 0;

int ask(int l, int r, int bit) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int odd = 0;
    for (int x : hidden)
        if (l <= x && x <= r && (bit < 0 || (x >> bit & 1))) odd ^= 1;
    return odd;
}

pair<int, int> findPair(int n) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d %d %d", &n, &hidden[0], &hidden[1]) != 3) return 0;
        used = 0;
        limitQ = 2 * (32 - __builtin_clz(n));
        auto [p, q] = findPair(n);
        printf("%d %d\n", p, q);
    }
    return 0;
}
