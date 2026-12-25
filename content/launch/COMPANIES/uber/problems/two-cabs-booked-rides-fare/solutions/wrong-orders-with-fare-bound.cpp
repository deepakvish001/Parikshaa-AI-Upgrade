#include <bits/stdc++.h>
using namespace std;

// Tries every order for both cabs, cutting a branch when even all unused fares cannot beat the best.
int n, x2, y2;
array<int, 7> r[14];
long long best, rest;
int used;

void go(int cab, int x, int y, int t, long long cur) {
    best = max(best, cur);
    if (cur + rest <= best) return;
    if (cab == 0) go(1, x2, y2, 0, cur);
    for (int i = 0; i < n; i++) {
        if (used >> i & 1) continue;
        auto& q = r[i];
        int a = t + abs(x - q[0]) + abs(y - q[1]);
        if (a > q[5]) continue;
        used |= 1 << i;
        rest -= q[6];
        go(cab, q[2], q[3], max(a, q[4]) + abs(q[0] - q[2]) + abs(q[1] - q[3]), cur + q[6]);
        used &= ~(1 << i);
        rest += q[6];
    }
}

int main() {
    int x1, y1;
    cin >> n >> x1 >> y1 >> x2 >> y2;
    for (int i = 0; i < n; i++) {
        for (int& v : r[i]) cin >> v;
        rest += r[i][6];
    }
    go(0, x1, y1, 0, 0);
    cout << best << '\n';
}
