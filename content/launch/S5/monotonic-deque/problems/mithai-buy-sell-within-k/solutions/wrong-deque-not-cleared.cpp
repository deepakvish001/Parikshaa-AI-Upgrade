#include <bits/stdc++.h>
using namespace std;

int p[100005];
deque<int> dq;  // BUG: one deque for all test cases, never cleared

int bestTrade(int n, int k) {
    int best = INT_MIN;
    for (int j = 1; j < n; j++) {
        int i = j - 1;
        while (!dq.empty() && p[dq.back()] >= p[i]) dq.pop_back();
        dq.push_back(i);
        while (dq.front() < j - k) dq.pop_front();
        best = max(best, p[j] - p[dq.front()]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        for (int x = 0; x < n; x++) cin >> p[x];
        out += to_string(bestTrade(n, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
