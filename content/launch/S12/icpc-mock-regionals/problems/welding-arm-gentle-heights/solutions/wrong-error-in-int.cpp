#include <bits/stdc++.h>
using namespace std;

// Return the smallest sum of |b_i - a_i| with -D <= b_{i+1} - b_i <= U.
long long leastError(const vector<long long>& a, long long U, long long D) {
    priority_queue<long long> low;
    priority_queue<long long, vector<long long>, greater<long long>> high;
    low.push(a[0]);
    high.push(a[0]);
    long long shiftLow = 0, shiftHigh = 0;
    int error = 0;
    for (size_t i = 1; i < a.size(); i++) {
        long long x = a[i];
        shiftLow -= D;
        shiftHigh += U;
        long long left = low.top() + shiftLow, right = high.top() + shiftHigh;
        if (x < left) {
            error += left - x;
            low.push(x - shiftLow);
            low.push(x - shiftLow);
            long long moved = low.top() + shiftLow;
            low.pop();
            high.push(moved - shiftHigh);  // viz: below
        } else if (x > right) {
            error += x - right;
            high.push(x - shiftHigh);
            high.push(x - shiftHigh);
            long long moved = high.top() + shiftHigh;
            high.pop();
            low.push(moved - shiftLow);  // viz: above
        } else {
            low.push(x - shiftLow);
            high.push(x - shiftHigh);  // viz: inside
        }
    }
    return error;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long U, D;
    cin >> n >> U >> D;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << leastError(a, U, D) << '\n';
    return 0;
}
