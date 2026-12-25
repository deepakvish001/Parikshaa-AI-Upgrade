#include <bits/stdc++.h>
using namespace std;

const int SIZE = 5000;

pair<int, int> findScams(int k, const vector<string>& rule, const string& s) {
    int m = rule.size();
    static bitset<SIZE> accept[26], state[4];
    for (int i = 0; i < m; i++)
        for (char ch : rule[i]) accept[ch - 'a'][i] = 1;
    int count = 0, first = 0;
    for (int t = 0; t < (int)s.size(); t++) {
        const bitset<SIZE>& ok = accept[s[t] - 'a'];
        bitset<SIZE> spent;
        for (int j = 0; j <= k; j++) {
            bitset<SIZE> shifted = state[j] << 1;
            shifted[0] = 1;
            state[j] = (shifted & ok) | spent;  // viz: update
            spent = (state[j] << 1);
            spent[0] = 1;
        }
        if (state[k][m - 1]) {
            count++;
            if (first == 0) first = t - m + 2;
        }
    }
    return {count, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    vector<string> rule(m);
    for (auto& position : rule) cin >> position;
    string s;
    cin >> s;
    auto [count, first] = findScams(k, rule, s);
    cout << count << ' ' << first << '\n';
    return 0;
}
