#include <bits/stdc++.h>
using namespace std;

// w and v are 0-based lists of the n hours. Return the largest total pay.
long long bestEarnings(int n, long long E, long long B, const vector<int>& w, const vector<int>& v) {
    vector<long long> P(n + 1, 0), f0(n + 2, 0), f1(n + 2, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + w[i];
    deque<int> plain, kept, drink;
    auto add = [](deque<int>& q, const vector<long long>& f, int j) {
        while (!q.empty() && f[q.back()] >= f[j]) q.pop_back();
        q.push_back(j);
    };
    auto least = [&](deque<int>& q, const vector<long long>& f, int i, long long limit) {
        while (P[i - 1] - P[q.front()] > limit) q.pop_front();
        return f[q.front()];
    };
    for (int i = 1; i <= n + 1; i++) {
        add(plain, f0, i - 1);
        add(kept, f1, i - 1);
        add(drink, f0, i - 1);
        long long here = i <= n ? v[i - 1] : 0;
        f0[i] = here + least(plain, f0, i, E);
        f1[i] = here + min(least(kept, f1, i, E), least(drink, f0, i, B));  // viz: rest
    }
    return accumulate(v.begin(), v.end(), 0LL) - min(f0[n + 1], least(drink, f0, n + 1, B));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long E, B;
    cin >> n >> E >> B;
    vector<int> w(n), v(n);
    for (int& x : w) cin >> x;
    for (int& x : v) cin >> x;
    cout << bestEarnings(n, E, B, w, v) << '\n';
    return 0;
}
