#include <bits/stdc++.h>
using namespace std;

// lo[i] <= h[i + 1] - h[i] <= hi[i] (0-indexed). Return {work, heights}.
pair<long long, vector<long long>> bedPlan(const vector<int>& a, const vector<int>& lo, const vector<int>& hi) {
    int n = a.size();
    priority_queue<long long> left;
    priority_queue<long long, vector<long long>, greater<long long>> right;
    long long shiftLeft = 0, shiftRight = 0, work = 0;
    vector<long long> best(n), h(n);
    for (int i = n - 1; i >= 0; i--) {
        if (i < n - 1) {
            shiftLeft -= lo[i];
            shiftRight -= hi[i];
        }
        long long x = a[i];
        if (!left.empty() && x < left.top() + shiftLeft) {
            long long top = left.top() + shiftLeft;
            work += top - x;
            left.pop();
            left.push(x - shiftLeft);
            left.push(x - shiftLeft);
            right.push(top - shiftRight);
        } else if (!right.empty() && x > right.top() + shiftRight) {
            long long top = right.top() + shiftRight;
            work += x - top;
            right.pop();
            right.push(x - shiftRight);
            right.push(x - shiftRight);
            left.push(top - shiftLeft);
        } else {
            left.push(x - shiftLeft);
            right.push(x - shiftRight);
        }
        best[i] = left.top() + shiftLeft;  // viz: back
    }
    h[0] = best[0];
    for (int i = 1; i < n; i++) h[i] = std::min(std::max(best[i], h[i - 1] + lo[i - 1]), h[i - 1] + hi[i - 1]);
    return {work, h};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), lo(n - 1), hi(n - 1);
    for (int& v : a) cin >> v;
    for (int& v : lo) cin >> v;
    for (int& v : hi) cin >> v;
    auto result = bedPlan(a, lo, hi);
    cout << result.first << '\n';
    for (int i = 0; i < n; i++) cout << result.second[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
