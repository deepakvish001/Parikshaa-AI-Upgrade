#include <bits/stdc++.h>
using namespace std;

// best[s] = the brightest diya in the arc s, s + 1, ..., s + k - 1, going round the circle.
// Walk the circle "twice": virtual index i stands for diya i % n. dq keeps virtual indices whose
// brightness falls from front to back, so the front is the brightest in the window.
vector<int> arcMax(const vector<int>& b, int k) {
    int n = b.size();
    vector<int> best(n);
    deque<int> dq;
    for (int i = 0; i < n + k - 1; i++) {
        while (!dq.empty() && b[dq.back() % n] <= b[i % n]) dq.pop_back();
        dq.push_back(i);  // viz: push
        if (dq.front() <= i - k) dq.pop_front();  // that diya is no longer in the arc
        if (i >= k - 1) {
            best[i - k + 1] = b[dq.front() % n];  // viz: arc
        }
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
    string out;
    for (int s = 0; s < n; s++) {
        if (s) out += ' ';
        out += to_string(best[s]);
    }
    out += '\n';
    cout << out;
    return 0;
}
