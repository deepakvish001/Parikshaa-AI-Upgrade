#include <bits/stdc++.h>
using namespace std;

// peaks[j] = the peak hour (0-based index) of hours j .. j + k - 1: the highest usage, the earliest on ties.
// dq keeps hour indices whose usage never rises from front to back; equal usage stays, the older in front.
vector<int> windowPeaks(const vector<int>& u, int k) {
    vector<int> peaks;
    deque<int> dq;
    int n = u.size();
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && u[dq.back()] < u[i]) dq.pop_back();  // strictly lower: never a peak again
        dq.push_back(i);  // viz: push
        if (dq.front() <= i - k) dq.pop_front();  // the front hour has left the window
        if (i >= k - 1) {
            peaks.push_back(dq.front());  // viz: window
        }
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
    vector<int> peaks = windowPeaks(u, k);
    vector<int> hours;
    for (int p : peaks) {
        // The peak index never goes back, so equal hours come one after another.
        if (hours.empty() || hours.back() != p + 1) hours.push_back(p + 1);
    }
    string out = to_string(hours.size()) + "\n";
    for (size_t j = 0; j < hours.size(); j++) {
        if (j) out += ' ';
        out += to_string(hours[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
