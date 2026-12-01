#include <bits/stdc++.h>
using namespace std;

// Mistake: the popped wrestler loses to the STRONGER of its two neighbours (max instead of min).
long long minPrize(const vector<int>& s) {
    vector<int> stk;
    long long total = 0;
    for (int x : s) {
        while (!stk.empty() && stk.back() <= x) {
            stk.pop_back();
            int cost = stk.empty() ? x : std::max(stk.back(), x);
            total += cost;
        }
        stk.push_back(x);
    }
    while (stk.size() > 1) {
        stk.pop_back();
        total += stk.back();
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    cout << minPrize(s) << '\n';
    return 0;
}
