#include <bits/stdc++.h>
using namespace std;

// Sum of the lower middle score after every batter. The sum can reach 10^11: long long.
long long middleSum(const vector<int>& scores) {
    // low: the smaller half, a max-heap (C++'s default); high: the bigger half, a min-heap.
    // After every step low.size() == high.size() or high.size() + 1, so low.top() is the middle.
    priority_queue<int> low;
    priority_queue<int, vector<int>, greater<int>> high;
    long long total = 0;
    for (int x : scores) {
        if (low.empty() || x <= low.top()) low.push(x);
        else high.push(x);
        if (low.size() > high.size() + 1) {
            high.push(low.top());
            low.pop();  // viz: move
        } else if (high.size() > low.size()) {
            low.push(high.top());
            high.pop();  // viz: move
        }
        int mid = low.top();
        total += mid;  // viz: middle
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> scores(n);
    for (int& x : scores) cin >> x;
    cout << middleSum(scores) << '\n';
    return 0;
}
