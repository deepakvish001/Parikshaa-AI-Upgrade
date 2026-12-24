#include <bits/stdc++.h>
using namespace std;

long long cheapestFire(long long S, const vector<int>& w, const vector<int>& c) {
    const long long INF = 1LL << 60;
    long long wood = w[0], one = c[0], two = INF;
    for (size_t i = 1; i < w.size(); i++) {
        long long nwood = w[i] + min({wood, one + S, two + S});
        long long none = c[i] + wood + S;
        long long ntwo = c[i] + one;
        wood = nwood, one = none, two = ntwo;  // viz: day
    }
    return min({wood, one, two});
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
