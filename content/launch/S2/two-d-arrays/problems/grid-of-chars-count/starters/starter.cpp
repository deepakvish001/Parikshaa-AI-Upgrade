#include <bits/stdc++.h>
using namespace std;

// Return 26 numbers: box k is how many times letter number k (a = 0, b = 1, ...)
// appears in the whole grid g.
vector<int> letterCounts(const vector<string>& g) {
    vector<int> counts(26, 0);
    // TODO: your code here
    return counts;
}

// Return the letter number with the biggest count. On a tie, the earlier letter.
int bestLetter(const vector<int>& counts) {
    // TODO: your code here
    return 0;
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
