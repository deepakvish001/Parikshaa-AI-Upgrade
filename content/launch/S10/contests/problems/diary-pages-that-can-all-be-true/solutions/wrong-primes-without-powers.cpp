#include <bits/stdc++.h>
using namespace std;

// pages holds pairs {m, r}. Return the number of believable runs.
long long countRuns(int n, const vector<pair<int, int>>& pages) {
    const int top = 1000001;
    vector<int> low(top, 0), held(top, 0), value(top, 0);
    for (int p = 2; p * p < top; p++)
        if (!low[p])
            for (int x = p * p; x < top; x += p)
                if (!low[x]) low[x] = p;
    vector<vector<int>> powers(n);
    for (int i = 0; i < n; i++) {
        int x = pages[i].first;
        while (x > 1) {
            int p = low[x] ? low[x] : x, q = 1;
            while (x % p == 0) {
                x /= p;
                if (q == 1) powers[i].push_back(p);
                q = p;
            }
        }
    }
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        int r = pages[right].second;
        for (int q : powers[right]) {
            while (held[q] && value[q] != r % q) {
                for (int old : powers[left]) held[old]--;
                left++;  // viz: drop
            }
        }
        for (int q : powers[right]) {
            held[q]++;
            value[q] = r % q;
        }
        total += right - left + 1;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> pages(n);
    for (auto& p : pages) cin >> p.first >> p.second;
    cout << countRuns(n, pages) << '\n';
    return 0;
}
