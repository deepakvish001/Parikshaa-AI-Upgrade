#include <bits/stdc++.h>
using namespace std;

// left[i], right[i] are the pages of one slip. Return the slips that stay, by first page.
vector<pair<int, int>> keptSlips(const vector<int>& left, const vector<int>& right) {
    vector<pair<int, int>> slips(left.size());
    for (size_t i = 0; i < left.size(); i++) slips[i] = {left[i], right[i]};
    sort(slips.begin(), slips.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        if (a.first != b.first) return a.first < b.first;
        return a.second > b.second;
    });
    vector<pair<int, int>> kept;
    int far = 0;
    for (size_t at = 0; at < slips.size(); at++) {
        if (slips[at].second >= far) {  // viz: look
            kept.push_back(slips[at]);
            far = slips[at].second;
        }
    }
    return kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n), right(n);
    for (int i = 0; i < n; i++) cin >> left[i] >> right[i];
    auto kept = keptSlips(left, right);
    cout << kept.size() << '\n';
    for (auto& s : kept) cout << s.first << ' ' << s.second << '\n';
    return 0;
}
