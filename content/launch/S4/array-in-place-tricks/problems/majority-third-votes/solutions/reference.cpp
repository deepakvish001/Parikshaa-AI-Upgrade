#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> votes(n);
    for (int i = 0; i < n; i++) cin >> votes[i];
    // Pass 1: Boyer-Moore with 2 candidates. Ids are at least 1, so 0 means "no candidate yet".
    int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
    for (int x : votes) {
        if (x == c1) {
            k1++;   // viz: match1
        } else if (x == c2) {
            k2++;   // viz: match2
        } else if (k1 == 0) {
            c1 = x; k1 = 1;   // viz: take1
        } else if (k2 == 0) {
            c2 = x; k2 = 1;   // viz: take2
        } else {
            k1--; k2--;   // viz: cancel
        }
    }
    // Pass 2: count the real votes of each candidate and keep those with more than n / 3.
    vector<int> winners;
    for (int c : {c1, c2}) {
        if (c != 0) {
            long long real = 0;
            for (int x : votes) if (x == c) real++;
            if (3 * real > n) {
                winners.push_back(c);   // viz: keep
            }
        }
    }
    sort(winners.begin(), winners.end());
    if (winners.empty()) {
        cout << -1 << '\n';
    } else {
        for (size_t i = 0; i < winners.size(); i++) cout << (i ? " " : "") << winners[i];
        cout << '\n';
    }
    return 0;
}
