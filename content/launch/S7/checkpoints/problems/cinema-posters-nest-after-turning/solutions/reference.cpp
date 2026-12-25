#include <bits/stdc++.h>
using namespace std;

int longestNest(const vector<int>& a, const vector<int>& b) {
    vector<pair<int, int>> posters;
    for (size_t i = 0; i < a.size(); i++) posters.push_back({min(a[i], b[i]), -max(a[i], b[i])});
    sort(posters.begin(), posters.end());
    vector<int> tail;
    for (auto& p : posters) {
        int side = -p.second;
        auto at = lower_bound(tail.begin(), tail.end(), side);
        if (at == tail.end()) tail.push_back(side);  // viz: place
        else *at = side;
    }
    return tail.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << longestNest(a, b) << '\n';
    return 0;
}
