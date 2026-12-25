#include <bits/stdc++.h>
using namespace std;

int bestJoy(const vector<array<int, 3>>& joy) {
    int a = 0, b = 0, c = 0;
    for (int last = 0; last < (int)joy.size(); last++) {
        a = 0, b = 0, c = 0;
        for (int i = 0; i <= last; i++) {
            int x = joy[i][0] + max(b, c);
            int y = joy[i][1] + max(a, c);
            int z = joy[i][2] + max(a, b);
            a = x, b = y, c = z;
        }
    }
    return max({a, b, c});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> joy(n);
    for (auto& day : joy) cin >> day[0] >> day[1] >> day[2];
    cout << bestJoy(joy) << '\n';
    return 0;
}
