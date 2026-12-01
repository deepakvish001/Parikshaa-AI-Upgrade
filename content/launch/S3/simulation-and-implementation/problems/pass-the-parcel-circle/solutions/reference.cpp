#include <bits/stdc++.h>
using namespace std;

// n <= 5000, so erasing from a vector (O(n) each) is fine: O(n^2) in all.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> kids(n);
    for (int i = 0; i < n; i++) kids[i] = i + 1;
    // The clockwise move for a step s when m children sit: s mod m, never negative.
    auto reduce = [](long long s, int m) {
        long long r = s % m;
        return (int)(r < 0 ? r + m : r);
    };
    int idx = 0;
    string left;
    for (int j = 0; j < n - 1; j++) {
        long long s;
        cin >> s;
        int m = kids.size();
        idx = (idx + reduce(s, m)) % m;                                        // viz: pass
        int gone = kids[idx];
        kids.erase(kids.begin() + idx);
        left += (j ? " " : "") + to_string(gone);                              // viz: leave
        if (idx == (int)kids.size()) idx = 0;
    }
    string out = left + "\n" + to_string(kids[0]) + "\n";                     // viz: winner
    cout << out;
    return 0;
}
