#include <bits/stdc++.h>
using namespace std;

string s, p;
vector<int> when;

bool hidden(int k) {
    size_t j = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (when[i] > k && s[i] == p[j]) {
            j++;
            if (j == p.size()) return true;
        }
    }
    return false;
}

// Tries k = 0, 1, 2, ... one by one and stops at the first k that fails: O(answer * |s|), up to 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r;
    cin >> s >> p >> r;
    when.assign(s.size(), r + 1);
    for (int t = 1; t <= r; t++) {
        int pos;
        cin >> pos;
        when[pos - 1] = t;
    }
    int ans = -1;
    for (int k = 0; k <= r; k++) {
        if (!hidden(k)) break;
        ans = k;
    }
    cout << ans << '\n';
    return 0;
}
