#include <bits/stdc++.h>
using namespace std;

// Return the number of different strings that can be left, modulo 10^9 + 7.
long long countNecklaces(const string& s) {
    const long long MOD = 1000000007;
    int n = s.size();
    vector<int> state(n + 1, 0), parent(1, 0), letter(1, -1), child(26, 0);
    int at = 0;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (letter[at] == c) {
            at = parent[at];
        } else {
            if (!child[at * 26 + c]) {
                child[at * 26 + c] = parent.size();
                parent.push_back(at);
                letter.push_back(c);
                child.resize(child.size() + 26, 0);
            }
            at = child[at * 26 + c];
        }
        state[i + 1] = at;
    }
    vector<long long> total(parent.size(), 0), stored(child.size(), 0);
    long long ways = 0;
    for (int i = n; i >= 0; i--) {
        int node = state[i];
        ways = (total[node] + (node == state[n])) % MOD;  // viz: here
        if (i) {
            int before = state[i - 1], key = before * 26 + (s[i - 1] - 'a');
            total[before] = (total[before] + ways - stored[key] + MOD) % MOD;
            stored[key] = ways;
        }
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << countNecklaces(s) << '\n';
    return 0;
}
