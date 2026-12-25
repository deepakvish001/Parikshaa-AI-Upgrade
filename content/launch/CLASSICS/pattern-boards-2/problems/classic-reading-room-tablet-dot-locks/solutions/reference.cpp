#include <bits/stdc++.h>
using namespace std;

int ways[10];

void walk(int at, int used, int length, int weight) {
    ways[length] += weight;
    for (int to = 0; to < 9; to++) {
        if (used >> to & 1) continue;
        bool over = (at / 3 + to / 3) % 2 == 0 && (at % 3 + to % 3) % 2 == 0;
        if (over && !(used >> ((at + to) / 2) & 1)) continue;
        walk(to, used | 1 << to, length + 1, weight);
    }
}

// Return how many patterns have between m and n dots.
long long countPatterns(int m, int n) {
    if (ways[1] == 0) {
        walk(0, 1 << 0, 1, 4);
        walk(1, 1 << 1, 1, 4);  // viz: start
        walk(4, 1 << 4, 1, 1);
    }
    long long total = 0;
    for (int length = m; length <= n; length++) total += ways[length];  // viz: add
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int m, n;
        cin >> m >> n;
        cout << countPatterns(m, n) << '\n';
    }
    return 0;
}
