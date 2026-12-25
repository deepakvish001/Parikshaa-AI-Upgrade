#include <bits/stdc++.h>
using namespace std;

static bitset<200000> where_[26];

pair<int, int> stencilPlaces(const string& s, const vector<string>& holes) {
    int n = s.size();
    for (int i = 0; i < n; i++) where_[s[i] - 'a'][i] = 1;
    bitset<200000> exact, near;
    exact.set();
    exact >>= 200000 - (n - (int)holes.size() + 1);
    near = exact;
    for (int j = 0; j < (int)holes.size(); j++) {
        bitset<200000> fits;
        for (char c : holes[j]) fits |= where_[c - 'a'];
        fits >>= j;
        near &= fits;  // viz: hole
        near |= exact;
        exact &= fits;
    }
    int first = near._Find_first();
    return {(int)near.count(), first < 200000 ? first + 1 : 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int m;
    cin >> s >> m;
    vector<string> holes(m);
    for (auto& h : holes) cin >> h;
    auto [good, first] = stencilPlaces(s, holes);
    cout << good << ' ' << first << '\n';
    return 0;
}
