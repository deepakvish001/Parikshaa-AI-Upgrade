#include <bits/stdc++.h>
using namespace std;

// Wrong: shifts each note in but never masks the old notes out. The key keeps the notes before the
// window too (up to 32 notes), so the same phrase after different notes gets different keys.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    string s;
    cin >> n >> L >> s;
    unsigned long long key = 0;
    unordered_set<unsigned long long> seen, twice;
    for (int i = 0; i < n; i++) {
        int c = s[i] == 'S' ? 0 : s[i] == 'R' ? 1 : s[i] == 'G' ? 2 : 3;
        key = (key << 2) | c;
        if (i >= L - 1) {
            if (seen.count(key)) twice.insert(key);
            else seen.insert(key);
        }
    }
    cout << twice.size() << '\n';
    return 0;
}
