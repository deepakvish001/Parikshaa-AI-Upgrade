#include <bits/stdc++.h>
using namespace std;

// Return {position, total sailing}.
pair<long long, long long> bestPier(const vector<int>& pos, const vector<int>& people) {
    int n = pos.size();
    vector<pair<int, int>> islands(n);
    long long everyone = 0, seen = 0, total = 0;
    for (int i = 0; i < n; i++) {
        islands[i] = {pos[i], people[i]};
        everyone += people[i];
    }
    sort(islands.begin(), islands.end());
    int pier = 0;
    for (auto& island : islands) {
        seen += island.second;  // viz: count
        if (2 * seen >= everyone) {
            pier = island.first;
            break;
        }
    }
    for (int i = 0; i < n; i++) total += (long long)people[i] * abs(pos[i] - pier);
    return {pier, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> pos(n), people(n);
    for (int& x : pos) cin >> x;
    for (int& x : people) cin >> x;
    auto answer = bestPier(pos, people);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
