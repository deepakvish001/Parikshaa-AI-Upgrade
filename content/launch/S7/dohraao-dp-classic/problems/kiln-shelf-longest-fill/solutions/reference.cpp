#include <bits/stdc++.h>
using namespace std;

int longestFill(int L, const vector<int>& w) {
    vector<char> can(L + 1, 0);
    can[0] = 1;
    int best = 0;
    for (int x : w) {
        for (int t = L; t >= x; t--)
            if (can[t - x]) can[t] = 1;
        for (int t = best; t <= L; t++)
            if (can[t]) best = t;  // viz: pot
    }
    return best;
}

int main() {
    int n, L;
    cin >> n >> L;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << longestFill(L, w) << '\n';
    return 0;
}
