#include <bits/stdc++.h>
using namespace std;

// Return the maximum of every window of k elements: a[0..k-1], a[1..k], ...
vector<int> windowMax(const vector<int>& a, int k) {
    vector<int> res;
    deque<int> dq;  // indices; values fall from front to back
    for (int i = 0; i < (int)a.size(); i++) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> res = windowMax(a, k);
    for (size_t i = 0; i < res.size(); i++) cout << (i ? " " : "") << res[i];
    cout << "\n";
}
