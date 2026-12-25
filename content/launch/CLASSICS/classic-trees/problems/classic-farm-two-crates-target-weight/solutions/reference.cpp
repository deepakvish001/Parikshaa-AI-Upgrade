#include <bits/stdc++.h>
using namespace std;

// Nodes 1..n, root 1, 0 means no child. Return {light, heavy} or {0, 0}.
pair<long long, long long> twoCrates(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, long long k) {
    vector<int> lo, hi;
    auto push = [](vector<int>& st, int x, const vector<int>& side) {
        while (x) { st.push_back(x); x = side[x]; }
    };
    push(lo, 1, left);
    push(hi, 1, right);
    while (val[lo.back()] < val[hi.back()]) {
        long long total = (long long)val[lo.back()] + val[hi.back()];  // viz: sum
        if (total == k) return {val[lo.back()], val[hi.back()]};
        if (total < k) {
            int x = lo.back();
            lo.pop_back();
            push(lo, right[x], left);
        } else {
            int x = hi.back();
            hi.pop_back();
            push(hi, left[x], right);
        }
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> val(n + 1), left(n + 1), right(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    auto [a, b] = twoCrates(n, val, left, right, k);
    cout << a << ' ' << b << '\n';
    return 0;
}
