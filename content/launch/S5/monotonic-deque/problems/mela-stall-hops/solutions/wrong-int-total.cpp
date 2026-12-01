#include <bits/stdc++.h>
using namespace std;

long long bestWalk(const vector<int>& a, int k, long long c) {
    int n = a.size();
    vector<int> best(n);  // BUG: totals reach 10^10 and keys best[j] + c*j more; int wraps around
    deque<int> dq;
    int ans = INT_MIN;
    int cc = (int)c;
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && dq.front() < i - k) dq.pop_front();
        int carry = 0;
        if (!dq.empty()) carry = max(0, best[dq.front()] + cc * dq.front() - cc * i);
        best[i] = a[i] + carry;
        ans = max(ans, best[i]);
        int key = best[i] + cc * i;
        while (!dq.empty() && best[dq.back()] + cc * dq.back() <= key) dq.pop_back();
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
