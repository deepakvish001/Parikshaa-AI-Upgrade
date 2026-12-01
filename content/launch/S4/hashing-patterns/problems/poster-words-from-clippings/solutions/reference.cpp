#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // How many copies of each word we can still cut out of the newspaper.
    unordered_map<string, int> have;
    have.reserve(2 * n);
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        have[w]++;  // viz: stock
    }
    int m;
    cin >> m;
    // Cut the headline words in order; the first word with no copy left is the missing one.
    for (int j = 0; j < m; j++) {
        string w;
        cin >> w;
        auto it = have.find(w);
        if (it == have.end() || it->second == 0) {
            string missing = w;  // viz: short
            cout << "NO " << missing << "\n";
            return 0;
        }
        it->second--;  // viz: use
    }
    cout << "YES\n";
    return 0;
}
