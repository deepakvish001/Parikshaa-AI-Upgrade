#include <bits/stdc++.h>
using namespace std;

int certainPlaces(int n, const vector<int>& t, const vector<int>& e) {
    vector<pair<int, int>> ranges(n);
    for (int i = 0; i < n; i++) ranges[i] = {t[i] - e[i], t[i] + e[i]};
    sort(ranges.begin(), ranges.end());
    int total = 0;
    int reach = -1000000000;
    for (int i = 0; i < n; i++) {
        auto [left, right] = ranges[i];
        if (reach < left && (i + 1 == n || ranges[i + 1].first > right)) total++;
        reach = max(reach, right);  // viz: seg
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), e(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> e[i];
    cout << certainPlaces(n, t, e) << '\n';
    return 0;
}
