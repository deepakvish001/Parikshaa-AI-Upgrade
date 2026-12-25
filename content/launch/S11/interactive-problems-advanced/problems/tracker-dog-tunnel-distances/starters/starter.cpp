#include <bits/stdc++.h>
using namespace std;

static vector<int> up;
static int secretRoom = 1, used = 0, limitQ = 0;

int ask(int v) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int a = v, b = secretRoom, steps = 0;
    while (a != b) {
        if (a > b) a = up[a];
        else b = up[b];
        steps++;
    }
    return steps;
}

int findRoom(int n, const vector<int>& parent) {
    // TODO: your code here
    return 1;
}

int main() {
    int n;
    if (scanf("%d %d", &n, &secretRoom) != 2) return 0;
    up.assign(n + 1, 0);
    for (int i = 2; i <= n; i++) if (scanf("%d", &up[i]) != 1) return 0;
    limitQ = 32 - __builtin_clz(n);
    printf("%d\n", findRoom(n, up));
    return 0;
}
