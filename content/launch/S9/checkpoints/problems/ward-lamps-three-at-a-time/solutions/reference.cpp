#include <bits/stdc++.h>
using namespace std;

// Return the number of fixable stretches.
long long countStretches(const string& s, const string& t) {
    long long seen[4] = {1, 0, 0, 0};
    long long total = 0;
    int state = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (s[i] != t[i]) state ^= 1 << (i % 3);
        int key = min(state, state ^ 7);
        total += seen[key];  // viz: add
        seen[key]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s, t;
    cin >> n >> s >> t;
    cout << countStretches(s, t) << '\n';
    return 0;
}
