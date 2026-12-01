#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every called word is compared with every wall word (their sorted
// copies are prepared once). With n = q = 10^5 that is 10^10 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> wall(n);
    for (auto& w : wall) {
        cin >> w;
        sort(w.begin(), w.end());
    }
    for (int j = 0; j < q; j++) {
        string c;
        cin >> c;
        sort(c.begin(), c.end());
        int cnt = 0;
        for (const string& w : wall)
            if (w == c) cnt++;
        cout << cnt << "\n";
    }
    return 0;
}
