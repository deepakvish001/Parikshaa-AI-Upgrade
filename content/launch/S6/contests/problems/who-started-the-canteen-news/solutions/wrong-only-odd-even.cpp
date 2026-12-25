#include <bits/stdc++.h>
using namespace std;

// friendship i joins a[i] and b[i]; who[j] first heard at minute[j]. Return the starters in order.
vector<int> possibleStarters(int n, int k, const vector<int>& a, const vector<int>& b, const vector<int>& who, const vector<int>& minute) {
    vector<vector<int>> near(n + 1);
    for (size_t i = 0; i < a.size(); i++) {
        near[a[i]].push_back(b[i]);
        near[b[i]].push_back(a[i]);
    }
    vector<int> fits(n + 1, 0);
    for (int j = 0; j < k; j++) {
        vector<int> heard(n + 1, -1), line = {who[j]};
        heard[who[j]] = 0;
        for (size_t head = 0; head < line.size(); head++) {
            int x = line[head];
            for (int y : near[x]) {
                if (heard[y] < 0) {
                    heard[y] = heard[x] + 1;
                    line.push_back(y);
                }
            }
        }
        for (int x : line) {
            if (heard[x] <= minute[j] && (minute[j] - heard[x]) % 2 == 0) {
                fits[x]++;  // viz: fit
            }
        }
    }
    vector<int> starters;
    for (int x = 1; x <= n; x++)
        if (fits[x] == k) starters.push_back(x);
    return starters;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> a(m), b(m), who(k), minute(k);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    for (int j = 0; j < k; j++) cin >> who[j] >> minute[j];
    vector<int> starters = possibleStarters(n, k, a, b, who, minute);
    cout << starters.size() << '\n';
    for (size_t i = 0; i < starters.size(); i++) cout << starters[i] << (i + 1 < starters.size() ? ' ' : '\n');
    return 0;
}
