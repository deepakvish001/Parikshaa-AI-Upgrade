#include <bits/stdc++.h>
using namespace std;

// counts[k] is how many times letter number k (a = 0, b = 1, ...) appears in the whole grid.
vector<int> letterCounts(const vector<string>& g) {
    vector<int> counts(26, 0);
    for (int r = 0; r < (int)g.size(); r++) {
        for (int c = 0; c < (int)g[r].size(); c++) {
            char ch = g[r][c];
            int k = ch - 'a';
            counts[k]++;  // viz: count
        }
    }
    return counts;
}

// Start from a, and move only on a strictly bigger count: a tie keeps the earlier letter.
int bestLetter(const vector<int>& counts) {
    int best = 0;
    for (int k = 1; k < 26; k++) {
        if (counts[k] > counts[best]) {
            best = k;  // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    vector<int> counts = letterCounts(g);
    int best = bestLetter(counts);
    cout << char('a' + best) << ' ' << counts[best] << '\n';
    return 0;
}
