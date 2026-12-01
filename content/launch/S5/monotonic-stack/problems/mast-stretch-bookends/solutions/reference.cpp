#include <bits/stdc++.h>
using namespace std;

// A stretch l..r is bookended when h[l] = h[r] = max(h[l..r]). Walk r from left to right with a stack
// of (height, count): heights strictly falling from bottom to top, count = how many masts of that height
// can still be a left end. The total reaches n(n + 1) / 2 = 5000050000: long long.
long long bookendStretches(const vector<int>& h) {
    vector<int> stH;
    vector<long long> stC;
    long long total = 0;
    for (int x : h) {
        while (!stH.empty() && stH.back() < x) {
            stH.pop_back();
            stC.pop_back();
        }
        if (!stH.empty() && stH.back() == x) {
            stC.back()++;
        } else {
            stH.push_back(x);
            stC.push_back(1);
        }
        total += stC.back();  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (auto& v : h) cin >> v;
    cout << bookendStretches(h) << '\n';
    return 0;
}
