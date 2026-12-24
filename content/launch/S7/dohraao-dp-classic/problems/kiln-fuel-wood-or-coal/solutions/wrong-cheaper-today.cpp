#include <bits/stdc++.h>
using namespace std;

long long cheapestFire(long long S, const vector<int>& w, const vector<int>& c) {
    long long total = min(w[0], c[0]);
    int run = c[0] < w[0];
    for (size_t i = 1; i < w.size(); i++) {
        long long wd = w[i] + (run ? S : 0), cl = c[i] + (run ? 0 : S);
        if (run < 2 && cl < wd) total += cl, run++;
        else total += wd, run = 0;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, S;
    cin >> n >> S;
    vector<int> w(n), c(n);
    for (int& x : w) cin >> x;
    for (int& x : c) cin >> x;
    cout << cheapestFire(S, w, c) << '\n';
    return 0;
}
