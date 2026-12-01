#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    string s;
    cin >> n >> L >> s;
    auto code = [](char c) { return c == 'S' ? 0 : c == 'R' ? 1 : c == 'G' ? 2 : 3; };   // 2 bits per note
    unsigned long long mask = (1ULL << (2 * L)) - 1;   // keeps the last L notes: 2 * L bits
    unsigned long long key = 0;
    unordered_set<unsigned long long> seen, twice;
    seen.reserve(2 * n + 1);
    for (int i = 0; i < n; i++) {
        key = ((key << 2) | code(s[i])) & mask;   // slide: add note i, drop note i - L
        if (i >= L - 1) {   // the window s[i - L + 1 .. i] is full
            if (seen.count(key)) {
                twice.insert(key);   // viz: again
            } else {
                seen.insert(key);   // viz: new
            }
        }
    }
    cout << twice.size() << '\n';
    return 0;
}
