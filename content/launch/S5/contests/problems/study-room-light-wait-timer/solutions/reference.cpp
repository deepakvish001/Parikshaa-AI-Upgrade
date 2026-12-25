#include <bits/stdc++.h>
using namespace std;

// visit i is from minute s[i] to e[i]. Return the smallest k.
int smallestWait(int n, int m, const vector<int>& s, const vector<int>& e) {
    vector<pair<int, int>> visits(n);
    for (int i = 0; i < n; i++) visits[i] = {s[i], e[i]};
    sort(visits.begin(), visits.end());
    vector<int> gaps;
    int end = visits[0].second;
    for (int i = 1; i < n; i++) {
        if (visits[i].first > end) gaps.push_back(visits[i].first - end);
        end = max(end, visits[i].second);  // viz: visit
    }
    sort(gaps.rbegin(), gaps.rend());
    return (int)gaps.size() >= m ? gaps[m - 1] : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    cout << smallestWait(n, m, s, e) << '\n';
    return 0;
}
