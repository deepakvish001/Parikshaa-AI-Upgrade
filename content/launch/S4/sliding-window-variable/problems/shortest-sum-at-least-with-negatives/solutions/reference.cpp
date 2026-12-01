#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    // p[j] = a[0] + ... + a[j - 1], the total of the first j days; p[0] = 0.
    // The block of days i + 1 .. j totals p[j] - p[i].
    vector<long long> p(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        p[i + 1] = p[i] + x;
    }
    int best = n + 1;   // n + 1 means "no block found yet"
    deque<int> dq;      // candidate starts i, oldest first, with p[i] strictly increasing
    for (int j = 0; j <= n; j++) {
        // The oldest start already reaches K with end j: record it and drop it.
        while (!dq.empty() && p[j] - p[dq.front()] >= k) {
            int i = dq.front();
            dq.pop_front();
            best = min(best, j - i);   // viz: front
        }
        // A start with p[i] >= p[j] can never beat start j again.
        while (!dq.empty() && p[dq.back()] >= p[j]) {
            dq.pop_back();   // viz: back
        }
        dq.push_back(j);   // viz: push
    }
    cout << (best <= n ? best : -1) << '\n';
    return 0;
}
