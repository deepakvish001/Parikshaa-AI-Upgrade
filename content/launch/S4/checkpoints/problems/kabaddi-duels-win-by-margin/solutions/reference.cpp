#include <bits/stdc++.h>
using namespace std;

int mostWins(int n, int m, int d, vector<int> h, vector<int> v) {
    sort(h.begin(), h.end());
    sort(v.begin(), v.end());
    int wins = 0;
    for (int x : h) {
        if (wins < m && x - v[wins] >= d) {  // viz: try
            wins++;
        }
    }
    return wins;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<int> h(n), v(m);
    for (int& x : h) cin >> x;
    for (int& x : v) cin >> x;
    cout << mostWins(n, m, d, h, v) << '\n';
    return 0;
}
