#include <bits/stdc++.h>
using namespace std;

int bestSum(int k, const vector<int>& a) {
    vector<int> best(k, -1);
    best[0] = 0;
    for (int x : a) {
        vector<int> nxt = best;
        for (int total : best) {
            if (total < 0) continue;
            int s = (int)((unsigned)total + (unsigned)x);
            if (s < 0) continue;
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
