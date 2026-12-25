#include <bits/stdc++.h>
using namespace std;

vector<pair<int, int>> addBooking(const vector<pair<int, int>>& slots, int s, int e) {
    vector<pair<int, int>> result;
    size_t i = 0, n = slots.size();
    while (i < n && slots[i].second < s) {
        result.push_back(slots[i]);  // viz: before
        i++;
    }
    while (i < n && slots[i].first <= e) {
        s = std::min(s, slots[i].first), e = std::max(e, slots[i].second);  // viz: join
        i++;
    }
    result.push_back({s, e});
    while (i < n) {
        result.push_back(slots[i]);  // viz: after
        i++;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> slots(n);
    for (auto& p : slots) cin >> p.first >> p.second;
    int s, e;
    cin >> s >> e;
    auto result = addBooking(slots, s, e);
    cout << result.size() << '\n';
    for (auto& p : result) cout << p.first << ' ' << p.second << '\n';
    return 0;
}
