#include <bits/stdc++.h>
using namespace std;

// Each order takes 1 day, must be done by day d, and pays fee.
// One order per day, from day 1. Return the largest total fee.
// Sort by deadline; keep a min-heap of the fees you keep; when it holds more
// orders than the deadline allows, drop the smallest fee.
long long bestFee(vector<array<int, 2>> ord) {  // {deadline, fee}
    sort(ord.begin(), ord.end());
    priority_queue<int, vector<int>, greater<int>> kept;
    long long total = 0;  // up to 2 * 10^5 fees of 10^9: needs long long
    for (auto [d, fee] : ord) {
        kept.push(fee);
        total += fee;
        if ((long long)kept.size() > d) {
            total -= kept.top();
            kept.pop();
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 2>> ord(n);
    for (auto& o : ord) cin >> o[0] >> o[1];
    cout << bestFee(ord) << "\n";
}
