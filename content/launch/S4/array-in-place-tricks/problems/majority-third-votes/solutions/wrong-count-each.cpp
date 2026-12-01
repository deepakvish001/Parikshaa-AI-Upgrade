#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every vote it counts that id's votes by scanning the whole list again.
// That is n * n = 10^10 comparisons for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> votes(n);
    for (int i = 0; i < n; i++) cin >> votes[i];
    vector<int> w;
    for (int i = 0; i < n; i++) {
        int cnt = 0;
        for (int j = 0; j < n; j++) {
            if (votes[j] == votes[i]) cnt++;
        }
        if (3LL * cnt > n && find(w.begin(), w.end(), votes[i]) == w.end()) w.push_back(votes[i]);
    }
    sort(w.begin(), w.end());
    if (w.empty()) cout << -1 << '\n';
    else {
        for (size_t i = 0; i < w.size(); i++) cout << (i ? " " : "") << w[i];
        cout << '\n';
    }
    return 0;
}
