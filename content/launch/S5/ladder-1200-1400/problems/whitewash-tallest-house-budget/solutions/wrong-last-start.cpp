#include <bits/stdc++.h>
using namespace std;

// Bug: updates the best run with >= instead of >, so among runs of the same longest length it keeps
// the LAST one, not the leftmost one the statement asks for.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long budget;
    cin >> n >> budget;
    vector<long long> h(n);
    for (auto& v : h) cin >> v;
    deque<int> dq;
    int bestLen = 0, bestStart = 0, l = 0;
    for (int r = 0; r < n; r++) {
        while (!dq.empty() && h[dq.back()] <= h[r]) dq.pop_back();
        dq.push_back(r);
        while (l <= r && h[dq.front()] * (long long)(r - l + 1) > budget) {
            if (dq.front() == l) dq.pop_front();
            l++;
        }
        if (r - l + 1 >= bestLen && r - l + 1 > 0) {
            bestLen = r - l + 1;
            bestStart = l + 1;
        }
    }
    cout << bestLen << " " << bestStart << "\n";
    return 0;
}
