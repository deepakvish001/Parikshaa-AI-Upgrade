#include <bits/stdc++.h>
using namespace std;

int longestStretch(const string& log, int m, int k) {
    int n = log.size();
    vector<int> runEnd(n, 0);
    for (int i = n - 1; i >= 0; i--)
        if (log[i] == '1') runEnd[i] = i + 1 < n && log[i + 1] == '1' ? runEnd[i + 1] : i;
    int left = 0, visits = 0, runStart = 0, best = 0;
    for (int right = 0; right < n; right++) {
        if (log[right] == '1') {
            if (right == 0 || log[right - 1] != '1') runStart = right;
            if ((right - max(runStart, left)) % m == 0) visits++;
        }
        while (visits > k) {
            if (log[left] == '1' && (min(runEnd[left], right) - left) % m == 0) visits--;
            left++;
        }
        best = max(best, right - left + 1);  // viz: grow
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    string log;
    cin >> m >> k >> log;
    cout << longestStretch(log, m, k) << '\n';
    return 0;
}
