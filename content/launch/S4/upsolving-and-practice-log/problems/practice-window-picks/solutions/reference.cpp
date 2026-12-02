#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, r, k;
    cin >> n >> r >> k;
    int lo = r + 100, hi = r + 200;  // the practice band, both ends included
    vector<pair<int, int>> picks;    // (rating, id): pairs compare by rating, then by id
    for (int j = 0; j < n; j++) {
        int pid, rating, solved;
        cin >> pid >> rating >> solved;
        if (solved == 0 && lo <= rating && rating <= hi) {
            picks.push_back({rating, pid});  // viz: keep
        }
    }
    // Sort ALL candidates by (rating, id) first; only then take the first k.
    sort(picks.begin(), picks.end());  // viz: sorted
    string out;
    int shown = min(k, (int)picks.size());
    for (int j = 0; j < shown; j++) {
        out += to_string(picks[j].second) + " " + to_string(picks[j].first) + "\n";  // viz: print
    }
    if (shown == 0) out = "none\n";
    cout << out;
    return 0;
}
