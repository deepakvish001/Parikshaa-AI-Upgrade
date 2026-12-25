#include <bits/stdc++.h>
using namespace std;

int fewestRepaints(const string& s, const vector<int>& k) {
    int n = s.size();
    bool even = false, odd = false, full = false;
    for (int x : k) {
        if (x == n) full = true;
        else if (x % 2 == 0) even = true;
        else if (x >= 3) odd = true;
    }
    vector<array<int, 26>> groups(n);
    for (auto& g : groups) g.fill(0);
    for (int i = 0; i < n; i++) {
        int key;
        if (even || (odd && full && n % 2 == 0)) key = 0;
        else if (odd) key = i % 2;
        else if (full) key = min(i, n - 1 - i);
        else key = i;
        groups[key][s[i] - 'a']++;  // viz: put
    }
    int answer = 0;
    for (auto& g : groups) {
        int total = 0, most = 0;
        for (int c : g) {
            total += c;
            most = max(most, c);
        }
        answer += total - most;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string s;
    cin >> n >> m >> s;
    vector<int> k(m);
    for (int& x : k) cin >> x;
    cout << fewestRepaints(s, k) << '\n';
    return 0;
}
