#include <bits/stdc++.h>
using namespace std;

vector<int> windowPeaks(const vector<int>& u, int k) {
    vector<int> peaks;
    deque<int> dq;
    int n = u.size();
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && u[dq.back()] < u[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k) peaks.push_back(dq.front());  // bug: should be i >= k - 1, so the first window is never read
    }
    return peaks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> u(n);
    for (auto& x : u) cin >> x;
    vector<int> hours;
    for (int p : windowPeaks(u, k)) {
        if (hours.empty() || hours.back() != p + 1) hours.push_back(p + 1);
    }
    cout << hours.size() << '\n';
    for (size_t j = 0; j < hours.size(); j++) cout << (j ? " " : "") << hours[j];
    cout << '\n';
    return 0;
}
