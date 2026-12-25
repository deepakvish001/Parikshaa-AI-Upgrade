#include <bits/stdc++.h>
using namespace std;

// mint is 0-based: mint[i] is the mint of tray i. Return one count for each question (a[k], b[k]).
vector<long long> mintPairs(int n, int D, const vector<int>& mint, const vector<int>& a, const vector<int>& b) {
    int limit = max(1, (int)sqrt((double)n));
    vector<vector<int>> trays(n + 1);
    for (int i = 0; i < n; i++) trays[mint[i]].push_back(i);
    unordered_map<int, vector<long long>> after, ahead;
    vector<long long> out;
    for (size_t k = 0; k < a.size(); k++) {
        int x = a[k], y = b[k];
        const vector<int>& first = trays[x];
        const vector<int>& second = trays[y];
        long long total = 0;
        if ((int)first.size() > limit) {
            vector<long long>& table = after[x];
            if (table.empty()) {
                table.assign(n + 1, 0);
                int inside = 0;
                for (int j = 0; j < n; j++) {
                    if (j > D && mint[j - D - 1] == x) inside--;
                    table[mint[j]] += inside;
                    if (mint[j] == x) inside++;
                }
            }
            total = table[y];
        } else if ((int)second.size() > limit) {
            vector<long long>& table = ahead[y];
            if (table.empty()) {
                table.assign(n + 1, 0);
                int inside = 0;
                for (int i = n - 1; i >= 0; i--) {
                    if (i + D + 1 < n && mint[i + D + 1] == y) inside--;
                    table[mint[i]] += inside;
                    if (mint[i] == y) inside++;
                }
            }
            total = table[x];
        } else {
            size_t low = 0, high = 0;
            for (int i : first) {
                while (low < second.size() && second[low] <= i) low++;
                while (high < second.size() && second[high] <= i + D) high++;
                total += (long long)(high - low);
            }
        }
        out.push_back(total);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, D;
    cin >> n >> q >> D;
    vector<int> mint(n), a(q), b(q);
    for (int& m : mint) cin >> m;
    for (int k = 0; k < q; k++) cin >> a[k] >> b[k];
    for (long long v : mintPairs(n, D, mint, a, b)) cout << v << '\n';
    return 0;
}
