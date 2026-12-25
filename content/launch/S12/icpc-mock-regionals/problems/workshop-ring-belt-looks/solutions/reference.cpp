#include <bits/stdc++.h>
using namespace std;

// commands holds {kind, x, y}. Append every look to seen and leave the final belt in belt.
void runBelt(vector<int>& belt, const vector<array<int, 3>>& commands, vector<int>& seen) {
    long long n = belt.size(), start = 0, step = 1;
    auto at = [&](long long s) { return ((start + step * s) % n + n) % n; };
    for (auto& c : commands) {
        if (c[0] == 1) {
            start = at(-(long long)c[1]);  // viz: turn
        } else if (c[0] == 2) {
            start = at(n - 1);  // viz: mirror
            step = -step;
        } else if (c[0] == 3) {
            swap(belt[at(c[1] - 1)], belt[at(c[2] - 1)]);  // viz: swap
        } else {
            seen.push_back(belt[at(c[1] - 1)]);  // viz: look
        }
    }
    vector<int> result(n);
    for (int s = 0; s < n; s++) result[s] = belt[at(s)];
    belt = result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> belt(n);
    for (int& v : belt) cin >> v;
    vector<array<int, 3>> commands(q);
    for (auto& c : commands) {
        c = {0, 0, 0};
        cin >> c[0];
        if (c[0] != 2) cin >> c[1];
        if (c[0] == 3) cin >> c[2];
    }
    vector<int> seen;
    runBelt(belt, commands, seen);
    for (int v : seen) cout << v << '\n';
    for (int i = 0; i < n; i++) cout << belt[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
