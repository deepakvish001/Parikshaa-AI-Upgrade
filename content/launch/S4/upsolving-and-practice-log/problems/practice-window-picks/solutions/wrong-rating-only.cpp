#include <bits/stdc++.h>
using namespace std;

// Mistake (misread): sorts the candidates by rating only. Problems with the same rating then come
// out in whatever order sort leaves them, not by increasing id.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, r, k;
    cin >> n >> r >> k;
    vector<pair<int, int>> picks;
    for (int j = 0; j < n; j++) {
        int pid, rating, solved;
        cin >> pid >> rating >> solved;
        if (solved == 0 && r + 100 <= rating && rating <= r + 200) picks.push_back({rating, pid});
    }
    sort(picks.begin(), picks.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        return a.first < b.first;
    });
    int shown = min(k, (int)picks.size());
    for (int j = 0; j < shown; j++) cout << picks[j].second << " " << picks[j].first << "\n";
    if (shown == 0) cout << "none\n";
    return 0;
}
