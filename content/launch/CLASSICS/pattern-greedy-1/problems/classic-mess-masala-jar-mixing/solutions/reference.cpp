#include <bits/stdc++.h>
using namespace std;

bool canReach(const vector<array<int, 3>>& jars, const array<int, 3>& target) {
    int a = 0, b = 0, c = 0;
    for (const auto& jar : jars) {
        if (jar[0] <= target[0] && jar[1] <= target[1] && jar[2] <= target[2]) {  // viz: jar
            a = std::max(a, jar[0]);
            b = std::max(b, jar[1]);
            c = std::max(c, jar[2]);
        }
    }
    return a == target[0] && b == target[1] && c == target[2];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    array<int, 3> target;
    cin >> target[0] >> target[1] >> target[2];
    vector<array<int, 3>> jars(n);
    for (auto& jar : jars) cin >> jar[0] >> jar[1] >> jar[2];
    cout << (canReach(jars, target) ? "YES" : "NO") << '\n';
    return 0;
}
