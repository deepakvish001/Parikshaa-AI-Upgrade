#include <bits/stdc++.h>
using namespace std;

// Wrong: uses C++'s default priority_queue (a MAX-heap) for the bigger half too. Its top is
// then the LARGEST of the bigger half, so a rebalance moves the wrong score into the smaller half.
int main() {
    int n;
    cin >> n;
    priority_queue<int> low, high;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (low.empty() || x <= low.top()) low.push(x);
        else high.push(x);
        if (low.size() > high.size() + 1) {
            high.push(low.top());
            low.pop();
        } else if (high.size() > low.size()) {
            low.push(high.top());
            high.pop();
        }
        total += low.top();
    }
    cout << total << '\n';
    return 0;
}
