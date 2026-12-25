#include <bits/stdc++.h>
using namespace std;

static bitset<200001> before_[2001];

// returns false when there is no filling; otherwise fills needed in increasing order
bool neededPlanks(int w, const vector<int>& a, vector<int>& needed) {
    int n = a.size();
    before_[0].reset();
    before_[0][0] = 1;
    for (int i = 0; i < n; i++) before_[i + 1] = before_[i] | (before_[i] << a[i]);
    if (!before_[n][w]) return false;
    bitset<200001> leftOpen;
    leftOpen[w] = 1;
    for (int i = n - 1; i >= 0; i--) {
        if ((before_[i] & leftOpen).none()) needed.push_back(i + 1);
        leftOpen |= leftOpen >> a[i];  // viz: plank
    }
    reverse(needed.begin(), needed.end());
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<int> a(n), needed;
    for (int& x : a) cin >> x;
    if (!neededPlanks(w, a, needed)) {
        cout << -1 << '\n';
        return 0;
    }
    cout << needed.size() << '\n';
    for (size_t i = 0; i < needed.size(); i++) cout << needed[i] << (i + 1 < needed.size() ? ' ' : '\n');
    return 0;
}
