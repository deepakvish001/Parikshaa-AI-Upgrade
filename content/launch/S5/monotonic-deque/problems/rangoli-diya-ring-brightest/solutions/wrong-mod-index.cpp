#include <bits/stdc++.h>
using namespace std;

vector<int> arcMax(const vector<int>& b, int k) {
    int n = b.size();
    vector<int> best(n);
    deque<int> dq;
    for (int i = 0; i < n + k - 1; i++) {
        while (!dq.empty() && b[dq.back()] <= b[i % n]) dq.pop_back();
        dq.push_back(i % n);  // bug: stores the real diya index, so the age check below compares it with a virtual index
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) best[i - k + 1] = b[dq.front()];
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> b(n);
    for (auto& x : b) cin >> x;
    vector<int> best = arcMax(b, k);
    for (int s = 0; s < n; s++) cout << (s ? " " : "") << best[s];
    cout << '\n';
    return 0;
}
