#include <bits/stdc++.h>
using namespace std;

// Return the smallest starting health.
long long startHealth(long long goal, const vector<long long>& change) {
    long long total = 0, lowest = 0;
    for (long long c : change) {
        total += c;  // viz: room
        lowest = std::min(lowest, total);
    }
    return std::max(1 - lowest, goal - total);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long goal;
    cin >> n >> goal;
    vector<long long> change(n);
    for (auto& c : change) cin >> c;
    cout << startHealth(goal, change) << '\n';
    return 0;
}
