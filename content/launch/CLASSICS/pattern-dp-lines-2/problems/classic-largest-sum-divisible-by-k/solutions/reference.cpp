#include <bits/stdc++.h>
using namespace std;

long long bestSum(int k, const vector<int>& a) {
    vector<long long> best(k, -1);
    best[0] = 0;
    for (int x : a) {
        vector<long long> nxt = best;
        for (long long total : best) {
            if (total < 0) continue;
            long long s = total + x;
            if (s > nxt[s % k]) nxt[s % k] = s;
        }
        best = nxt;  // viz: take
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestSum(k, a) << '\n';
    return 0;
}
