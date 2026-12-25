#include <bits/stdc++.h>
using namespace std;

pair<int, int> rankMoves(const vector<int>& before, const vector<int>& after) {
    int n = before.size();
    vector<int> oldSorted = before, newSorted = after;
    sort(oldSorted.begin(), oldSorted.end());
    sort(newSorted.begin(), newSorted.end());
    oldSorted.erase(unique(oldSorted.begin(), oldSorted.end()), oldSorted.end());
    newSorted.erase(unique(newSorted.begin(), newSorted.end()), newSorted.end());
    int up = 0, down = 0;
    for (int i = 0; i < n; i++) {
        int oldRank = oldSorted.end() - upper_bound(oldSorted.begin(), oldSorted.end(), before[i]) + 1;
        int newRank = newSorted.end() - upper_bound(newSorted.begin(), newSorted.end(), after[i]) + 1;
        up += newRank < oldRank;  // viz: student
        down += newRank > oldRank;
    }
    return {up, down};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> before(n), after(n);
    for (int& x : before) cin >> x;
    for (int& x : after) cin >> x;
    auto [up, down] = rankMoves(before, after);
    cout << up << ' ' << down << '\n';
    return 0;
}
