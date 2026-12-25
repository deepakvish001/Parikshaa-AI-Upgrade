#include <bits/stdc++.h>
using namespace std;

long long minShift(const vector<long long>& x, const vector<long long>& lo, const vector<long long>& hi) {
    priority_queue<long long> left;
    priority_queue<long long, vector<long long>, greater<long long>> right;
    long long addLeft = 0, addRight = 0;
    int cost = 0;
    for (size_t i = 0; i < x.size(); i++) {
        if (i > 0) addLeft += lo[i - 1], addRight += hi[i - 1];
        long long p = x[i];
        if (!left.empty() && p < left.top() + addLeft) {
            long long top = left.top() + addLeft;
            left.pop();
            left.push(p - addLeft);
            left.push(p - addLeft);
            right.push(top - addRight);
            cost += top - p;
        } else if (!right.empty() && p > right.top() + addRight) {
            long long top = right.top() + addRight;
            right.pop();
            right.push(p - addRight);
            right.push(p - addRight);
            left.push(top - addLeft);
            cost += p - top;
        } else {
            left.push(p - addLeft);
            right.push(p - addRight);
        }
        long long flat[2] = {left.top() + addLeft, right.top() + addRight};  // viz: kennel
        (void)flat;
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), lo(n - 1), hi(n - 1);
    for (auto& value : x) cin >> value;
    for (int i = 0; i + 1 < n; i++) cin >> lo[i] >> hi[i];
    cout << minShift(x, lo, hi) << '\n';
    return 0;
}
