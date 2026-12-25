#include <bits/stdc++.h>
using namespace std;

// a[i] is the gap of camera i. Return {count, first}.
pair<int, int> flashSeconds(int n, int T, int k, const vector<int>& a) {
    vector<int> same(T + 1, 0), flashes(T + 1, 0);
    for (int x : a)
        if (x <= T) same[x]++;
    for (int x : a) {
        for (int t = x; t <= T; t += x) {
            volatile int one = 1;
            flashes[t] += one;
        }
    }
    int total = 0, first = 0;
    for (int t = 1; t <= T; t++) {
        if (flashes[t] == k) {
            total++;
            if (first == 0) first = t;
        }
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T, k;
    cin >> n >> T >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [total, first] = flashSeconds(n, T, k, a);
    cout << total << ' ' << first << '\n';
    return 0;
}
