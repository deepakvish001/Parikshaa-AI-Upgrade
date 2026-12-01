#include <bits/stdc++.h>
using namespace std;

string s, p;
vector<int> when;   // when[i]: the wipe that erases position i (0-based), 1..r; r + 1 if never wiped

// After the first k wipes, can p still be read from the letters that are left?
bool hidden(int k) {
    size_t j = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (when[i] >= k && s[i] == p[j]) {   // keeps the letter of wipe k, which is already gone
            j++;
            if (j == p.size()) return true;
        }
    }
    return false;
}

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
    int lo = 0, hi = r, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        bool ok = hidden(mid);
        if (ok) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
