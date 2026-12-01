#include <bits/stdc++.h>
using namespace std;

vector<int> windowMins(const vector<int>& s, int k) {
    vector<int> mins;
    deque<int> dq;
    int n = s.size();
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && s[dq.back()] >= s[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() < i - k) dq.pop_front();  // bug: should be <=, so index i - k stays: k + 1 matches
        if (i >= k - 1) mins.push_back(s[dq.front()]);
    }
    return mins;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> s(n);
    for (auto& x : s) cin >> x;
    vector<int> mins = windowMins(s, k);
    int best = -1, start = 0;
    for (int j = 0; j < (int)mins.size(); j++) {
        if (mins[j] > best) {
            best = mins[j];
            start = j;
        }
    }
    cout << best << ' ' << start + 1 << '\n';
    return 0;
}
