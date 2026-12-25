#include <bits/stdc++.h>
using namespace std;

// checks[i] = {l, r}, places from 1. Return one answer per check.
vector<int> countHeld(const string& s, const vector<pair<int, int>>& checks) {
    int n = s.size();
    vector<int> books(n + 1, 0), left(n, -1), right(n, n);
    int last = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '|') last = i;
        left[i] = last;
        books[i + 1] = books[i] + (s[i] == 'b');  // viz: scan
    }
    int nearest = n;
    for (int i = n - 1; i >= 0; i--) {
        if (s[i] == '|') nearest = i;
        right[i] = nearest;
    }
    vector<int> answers;
    for (auto [l, r] : checks) {
        int first = right[l - 1], end = left[min(r, n - 1)];
        answers.push_back(first < end ? books[end] - books[first] : 0);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s;
    cin >> n >> q >> s;
    vector<pair<int, int>> checks(q);
    for (auto& c : checks) cin >> c.first >> c.second;
    for (int answer : countHeld(s, checks)) cout << answer << '\n';
    return 0;
}
