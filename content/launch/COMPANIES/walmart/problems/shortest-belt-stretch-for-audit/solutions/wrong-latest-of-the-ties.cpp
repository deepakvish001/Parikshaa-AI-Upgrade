#include <bits/stdc++.h>
using namespace std;

// Return {length, start} with start from 1, or {-1, 0}.
pair<int, int> auditStretch(int n, int k, int m, const vector<int>& code) {
    vector<int> have(100001, 0);
    int ready = 0, left = 0, best = -1, at = 0;
    for (int right = 0; right < n; right++) {
        have[code[right]]++;  // viz: add
        if (have[code[right]] == m) ready++;
        while (ready >= k) {
            if (best < 0 || right - left + 1 <= best) {
                best = right - left + 1;
                at = left + 1;
            }
            if (have[code[left]] == m) ready--;
            have[code[left]]--;
            left++;
        }
    }
    return {best, at};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> code(n);
    for (int& x : code) cin >> x;
    auto [length, start] = auditStretch(n, k, m, code);
    if (length < 0) cout << -1 << '\n';
    else cout << length << ' ' << start << '\n';
    return 0;
}
