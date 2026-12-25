#include <bits/stdc++.h>
using namespace std;

long long mostRupees(const string& s, const map<string, int>& pairs) {
    int n = s.size();
    const long long NONE = -1000000000000000000LL;
    long long pay[26][26] = {};
    for (const auto& p : pairs) pay[p.first[0] - 'a'][p.first[1] - 'a'] = p.second;
    vector<vector<long long>> full(n + 1, vector<long long>(n + 1, NONE));
    for (int i = 0; i <= n; i++) full[i][i] = 0;
    for (int length = 2; length <= n; length += 2) {
        for (int i = 0; i + length <= n; i++) {
            int j = i + length;
            long long value = pay[s[i] - 'a'][s[j - 1] - 'a'];
            long long top = NONE;
            if (value > 0 && full[i + 1][j - 1] >= 0) top = full[i + 1][j - 1] + value;
            for (int k = i + 2; k < j; k += 2)
                if (full[i][k] >= 0 && full[k][j] >= 0) top = std::max(top, full[i][k] + full[k][j]);
            full[i][j] = top;  // viz: part
        }
    }
    vector<long long> best(n + 1, 0);
    for (int j = 1; j <= n; j++) {
        best[j] = best[j - 1];
        for (int i = j - 2; i >= 0; i -= 2)
            if (full[i][j] >= 0) best[j] = std::max(best[j], best[i] + full[i][j]);
    }
    return (int)best[n];
}

int main() {
    string s;
    int m;
    cin >> s >> m;
    map<string, int> pairs;
    for (int i = 0; i < m; i++) {
        string two;
        int amount;
        cin >> two >> amount;
        pairs[two] = amount;
    }
    cout << mostRupees(s, pairs) << '\n';
    return 0;
}
