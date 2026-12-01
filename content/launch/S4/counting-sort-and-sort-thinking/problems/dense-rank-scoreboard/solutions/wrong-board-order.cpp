#include <bits/stdc++.h>
using namespace std;

// Mistake: it sorts the scores alone, so it no longer knows which team each score came from.
// It prints the ranks in board order (1 1 2 3 ...) instead of the input order of the teams.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    sort(s.begin(), s.end(), greater<int>());
    int rank = 0, prev = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] != prev) {
            rank++;
            prev = s[i];
        }
        if (i > 0) cout << ' ';
        cout << rank;
    }
    cout << '\n';
    return 0;
}
