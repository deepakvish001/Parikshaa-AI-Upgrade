#include <bits/stdc++.h>
using namespace std;

// Count the cuts of a into safe groups, modulo 1000000007.
long long countPlans(int n, const vector<int>& a) {
    const long long mod = 1000000007;
    struct Start {
        int value, index;
        long long total, group;
        int before;
    };
    vector<long long> prefix(n + 1, 0);
    prefix[0] = 1;
    vector<Start> stack;
    long long way = 1;
    for (int r = 1; r <= n; r++) {
        int x = a[r - 1];
        while (!stack.empty() && stack.back().value < x) {
            stack.pop_back();  // viz: pop
        }
        long long total = way, same = way;
        int heavier = 0;
        if (!stack.empty()) {
            const Start& top = stack.back();
            total = (top.total + way) % mod;
            if (top.value == x) {
                same = (top.group + way) % mod;
                heavier = top.before;
            } else {
                heavier = top.index;
            }
        }
        stack.push_back({x, r, total, same, heavier});
        long long ends = prefix[r - 1] - (heavier ? prefix[heavier - 1] : 0);
        way = ((ends + total - same) % mod + mod) % mod;
        prefix[r] = (prefix[r - 1] + way) % mod;  // viz: add
    }
    return way;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countPlans(n, a) << '\n';
    return 0;
}
