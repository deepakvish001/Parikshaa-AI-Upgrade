#include <bits/stdc++.h>
using namespace std;

vector<int> letterCounts(const vector<string>& g) {
    vector<int> counts(26, 0);
    for (int r = 0; r < (int)g.size(); r++)
        for (int c = 0; c < (int)g[r].size(); c++) counts[g[r][c] - 'a']++;
    return counts;
}

// Wrong: >= moves best on an equal count too, so a tie ends on the LATER letter.
int bestLetter(const vector<int>& counts) {
    int best = 0;
    for (int k = 1; k < 26; k++)
        if (counts[k] >= counts[best]) best = k;
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    vector<int> counts = letterCounts(g);
    int best = bestLetter(counts);
    cout << char('a' + best) << ' ' << counts[best] << '\n';
    return 0;
}
