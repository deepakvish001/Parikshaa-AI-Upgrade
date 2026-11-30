#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): the recursion is right, but it never stores a level. Every employee
// climbs the whole chain again, so on one chain of 100000 people the calls add up to
// 1 + 2 + ... + 100000, about 5 * 10^9.
int boss[100001];

int levelOf(int i) {
    if (boss[i] == 0) return 1;
    return 1 + levelOf(boss[i]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> boss[i];
    string out;
    int deepest = 0;
    for (int i = 1; i <= n; i++) {
        int d = levelOf(i);
        out += to_string(d);
        out += (i == n ? '\n' : ' ');
        deepest = max(deepest, d);
    }
    out += to_string(deepest);
    out += '\n';
    cout << out;
    return 0;
}
