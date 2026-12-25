#include <bits/stdc++.h>
using namespace std;

long long fewestPairMoves(const string& s, const string& t) {
    int n = s.size(), surplus = 0;
    vector<int> prefix(n);
    for (int i = 0; i < n; i++) {
        int have = (s[i] == 'L') != (i % 2 == 1);
        int want = (t[i] == 'L') != (i % 2 == 1);
        surplus += have - want;
        prefix[i] = surplus;  // viz: scan
    }
    if (surplus != 0) return -1;
    vector<int> order = prefix;
    sort(order.begin(), order.end());
    long long moves = 0, middle = order[n / 2];
    for (int x : prefix) moves += llabs(x - middle);
    return moves;
}

int main() {
    int n;
    string s, t;
    cin >> n >> s >> t;
    cout << fewestPairMoves(s, t) << '\n';
    return 0;
}
