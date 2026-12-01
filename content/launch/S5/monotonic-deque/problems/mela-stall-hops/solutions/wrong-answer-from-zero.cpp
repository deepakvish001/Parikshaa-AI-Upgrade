#include <bits/stdc++.h>
using namespace std;

long long bestWalk(const vector<int>& a, int k, long long c) {
    int n = a.size();
    vector<long long> best(n);
    deque<int> dq;
    long long ans = 0;  // BUG: as if visiting no stall were allowed; when every plan is a loss it prints 0
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && dq.front() < i - k) dq.pop_front();
        long long carry = 0;
        if (!dq.empty()) carry = max(0LL, best[dq.front()] + c * dq.front() - c * i);
        best[i] = a[i] + carry;
        ans = max(ans, best[i]);
        long long key = best[i] + c * i;
        while (!dq.empty() && best[dq.back()] + c * dq.back() <= key) dq.pop_back();
        dq.push_back(i);
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long c;
    cin >> n >> k >> c;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    cout << bestWalk(a, k, c) << '\n';
    return 0;
}
