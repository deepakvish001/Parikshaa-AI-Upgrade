#include <bits/stdc++.h>
using namespace std;

// Return the wait of every day, 0 if no refund ever comes.
vector<int> refundWait(const vector<int>& price, int c) {
    vector<int> wait(price.size(), 0);
    priority_queue<pair<int, int>> heap;
    for (int day = 0; day < (int)price.size(); day++) {
        long long need = (long long)price[day] + c;
        while (!heap.empty() && heap.top().first >= need) {
            int old = heap.top().second;
            heap.pop();
            wait[old] = day - old;  // viz: pay
        }
        heap.push({price[day], day});  // viz: join
    }
    return wait;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> price(n);
    for (int& x : price) cin >> x;
    vector<int> wait = refundWait(price, c);
    for (int i = 0; i < n; i++) cout << wait[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
