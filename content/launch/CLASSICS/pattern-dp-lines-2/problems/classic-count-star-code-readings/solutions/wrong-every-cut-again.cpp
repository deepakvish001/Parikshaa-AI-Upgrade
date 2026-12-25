#include <bits/stdc++.h>
using namespace std;

string s;

long long one(char c) { return c == '*' ? 9 : c == '0' ? 0 : 1; }

long long two(char a, char b) {
    if (a == '*') return b == '*' ? 15 : b <= '6' ? 2 : 1;
    if (a == '1') return b == '*' ? 9 : 1;
    if (a == '2') return b == '*' ? 6 : b <= '6' ? 1 : 0;
    return 0;
}

long long go(size_t at) {
    if (at == s.size()) return 1;
    long long total = one(s[at]) * go(at + 1);
    if (at + 1 < s.size()) total += two(s[at], s[at + 1]) * go(at + 2);
    return total % 1000000007;
}

int main() {
    cin >> s;
    cout << go(0) << '\n';
}
