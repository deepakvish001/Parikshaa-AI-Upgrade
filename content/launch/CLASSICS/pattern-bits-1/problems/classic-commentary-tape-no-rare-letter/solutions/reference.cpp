#include <bits/stdc++.h>
using namespace std;

static void solve(const string& s, int k, int left, int right, int& best, int& at) {
    int count[26] = {0};
    for (int i = left; i < right; i++) count[s[i] - 'a']++;  // viz: piece
    bool clean = true;
    for (int c = 0; c < 26; c++)
        if (count[c] > 0 && count[c] < k) clean = false;
    if (clean) {
        if (right - left > best) {
            best = right - left;
            at = left + 1;
        }
        return;
    }
    int begin = left;
    for (int i = left; i <= right; i++) {
        if (i == right || count[s[i] - 'a'] < k) {
            if (i - begin >= k) solve(s, k, begin, i, best, at);
            begin = i + 1;
        }
    }
}

// Return {length, start} of the longest clip whose letters all occur at least k times, {0, 0} if none.
pair<int, int> longestClip(const string& s, int k) {
    int best = 0, at = 0;
    if ((int)s.size() >= k) solve(s, k, 0, (int)s.size(), best, at);
    return {best, at};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    auto [len, start] = longestClip(s, k);
    cout << len << ' ' << start << '\n';
    return 0;
}
