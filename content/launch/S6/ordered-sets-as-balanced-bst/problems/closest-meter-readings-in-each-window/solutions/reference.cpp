#include <bits/stdc++.h>
using namespace std;

// Return {smallest difference, how many} for every group of k readings.
vector<pair<int, int>> closestReadings(const vector<int>& a, int k) {
    multiset<int> vals;
    map<int, int> gaps;
    auto change = [&](int d, int step) {
        if ((gaps[d] += step) == 0) gaps.erase(d);
    };
    vector<pair<int, int>> answers;
    for (int right = 0; right < (int)a.size(); right++) {
        int x = a[right];
        auto next = vals.upper_bound(x);  // viz: add
        bool hasNext = next != vals.end(), hasPrev = next != vals.begin();
        if (hasNext && hasPrev) change(*next - *prev(next), -1);
        if (hasPrev) change(x - *prev(next), 1);
        if (hasNext) change(*next - x, 1);
        vals.insert(x);
        if (right >= k) {
            int old = a[right - k];
            auto after = vals.erase(vals.find(old));
            bool hasAfter = after != vals.end(), hasBefore = after != vals.begin();
            if (hasBefore) change(old - *prev(after), -1);
            if (hasAfter) change(*after - old, -1);
            if (hasBefore && hasAfter) change(*after - *prev(after), 1);
        }
        if (right >= k - 1) answers.push_back(*gaps.begin());
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    for (const auto& [smallest, howMany] : closestReadings(a, k)) cout << smallest << ' ' << howMany << '\n';
    return 0;
}
