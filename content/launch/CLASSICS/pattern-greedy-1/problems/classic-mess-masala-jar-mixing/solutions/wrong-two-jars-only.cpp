#include <bits/stdc++.h>
using namespace std;

bool canReach(const vector<array<int, 3>>& jars, const array<int, 3>& target) {
    array<int, 3> last = {0, 0, 0};
    for (const auto& jar : jars) {
        if (jar[0] > target[0] || jar[1] > target[1] || jar[2] > target[2]) continue;
        array<int, 3> mix = {std::max(last[0], jar[0]), std::max(last[1], jar[1]), std::max(last[2], jar[2])};
        if (mix == target) return true;
        last = jar;
    }
    return false;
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
