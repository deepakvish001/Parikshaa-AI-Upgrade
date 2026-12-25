#include <bits/stdc++.h>
using namespace std;

bool shorterText(const string& a, const string& b) {
    if (a.size() != b.size()) return a.size() < b.size();
    return a < b;
}

// words are the names. Return the shortest strip that shows them all.
string shortestText(const vector<string>& words) {
    set<string> unique(words.begin(), words.end());
    vector<string> names;
    for (const string& a : unique) {
        bool inside = false;
        for (const string& b : unique)
            if (a != b && b.find(a) != string::npos) inside = true;
        if (!inside) names.push_back(a);
    }
    int n = names.size();
    vector<vector<string>> add(n, vector<string>(n));
    for (int a = 0; a < n; a++)
        for (int b = 0; b < n; b++) {
            int k = (int)min(names[a].size(), names[b].size()) - 1;
            while (k > 0 && names[a].compare(names[a].size() - k, k, names[b], 0, k) != 0) k--;
            add[a][b] = names[b].substr(max(k, 0));
        }
    int full = (1 << n) - 1;
    vector<vector<string>> dp(1 << n, vector<string>(n));
    for (int i = 0; i < n; i++) dp[1 << i][i] = names[i];
    for (int mask = 1; mask < full; mask++) {
        for (int last = 0; last < n; last++) {
            if (dp[mask][last].empty()) continue;
            for (int nxt = 0; nxt < n; nxt++) {
                if (!(mask >> nxt & 1)) {
                    string cand = dp[mask][last] + add[last][nxt];
                    string& cur = dp[mask | 1 << nxt][nxt];
                    if (cur.empty() || shorterText(cand, cur)) cur = cand;  // viz: state
                }
            }
        }
    }
    string best;
    for (const string& s : dp[full])
        if (!s.empty() && (best.empty() || shorterText(s, best))) best = s;
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    cout << shortestText(words) << '\n';
    return 0;
}
