#include <bits/stdc++.h>
using namespace std;

// Score of i < j is (h[i] - x[i]) + (h[j] + x[j]), allowed when x[j] - x[i] <= k. Scores can
// reach about 3 * 10^9, so everything is long long. Returns false when no pair is allowed.
bool bestPair(const vector<long long>& x, const vector<long long>& h, long long k, long long& best) {
    // dq: indexes i with x[i] >= x[j] - k; h[i] - x[i] strictly falls from the front to the back.
    deque<int> dq;
    bool found = false;
    for (int j = 0; j < (int)x.size(); j++) {
        while (!dq.empty() && x[dq.front()] < x[j] - k) {
            dq.pop_front();  // viz: drop
        }
        if (!dq.empty()) {
            int i = dq.front();
            long long score = h[i] - x[i] + h[j] + x[j];
            if (!found || score > best) {
                found = true;
                best = score;  // viz: score
            }
        }
        // j becomes a partner for later hoardings; it hides every earlier one that is no better.
        while (!dq.empty() && h[dq.back()] - x[dq.back()] <= h[j] - x[j]) dq.pop_back();
        dq.push_back(j);  // viz: push
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> x(n), h(n);
    for (auto& v : x) cin >> v;
    for (auto& v : h) cin >> v;
    long long best = 0;
    if (bestPair(x, h, k, best)) cout << best << '\n';
    else cout << "NO PAIR\n";
    return 0;
}
