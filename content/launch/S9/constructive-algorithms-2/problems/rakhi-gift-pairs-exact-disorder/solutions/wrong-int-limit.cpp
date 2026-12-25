#include <bits/stdc++.h>
using namespace std;

// Return the box numbers from the front of the line, or an empty vector if there is no answer.
vector<int> swapGifts(int n, int m, long long k) {
    long long M = m;
    if ((k - M) % 2 != 0 || k < M || k > (int)((unsigned)m * (unsigned)(2 * n - 2 * m - 1))) return {};
    long long total = (k + M) / 2;
    bool cross = n == 2 * m && (total - M) % 2 != 0;
    if (cross) total++;
    string line;
    if (total >= M * M) {
        line.assign(n, '.');
        for (int i = 0; i < m; i++) line[i] = '(';
        long long extra = total - M * M;
        for (int i = m - 1; i >= 0; i--) {
            int shift = (int)min<long long>(extra, n - 2 * m);
            extra -= shift;
            line[m + i + shift] = ')';  // viz: close
        }
    } else {
        bool dot = (total - M) % 2 != 0;
        if (dot) total--;
        line.assign(2 * m, ')');
        long long extra = (M * (2 * M + 1) - total) / 2 - M * (M + 1) / 2;
        for (int i = m; i >= 1; i--) {
            int shift = (int)min<long long>(extra, i - 1);
            extra -= shift;
            line[i + shift - 1] = '(';  // viz: open
        }
        if (dot) line.insert(1, ".");
        line.resize(n, '.');
    }
    vector<int> partner(n), stk;
    for (int i = 0; i < n; i++) {
        partner[i] = i;
        if (line[i] == '(') {
            stk.push_back(i);
        } else if (line[i] == ')') {
            int j = stk.back();
            stk.pop_back();
            partner[i] = j, partner[j] = i;  // viz: pair
        }
    }
    if (cross) {
        for (int p = 0; p + 1 < n; p++) {
            if (line[p] == '(' && line[p + 1] == '(') {
                int a = partner[p], b = partner[p + 1];
                partner[p] = b, partner[b] = p;
                partner[p + 1] = a, partner[a] = p + 1;
                break;
            }
        }
    }
    for (int& j : partner) j++;
    return partner;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        long long k;
        cin >> n >> m >> k;
        vector<int> answer = swapGifts(n, m, k);
        if (answer.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
