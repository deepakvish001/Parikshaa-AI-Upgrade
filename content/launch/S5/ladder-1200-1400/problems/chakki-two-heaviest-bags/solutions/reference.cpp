#include <bits/stdc++.h>
using namespace std;

pair<int, long long> millBags(const vector<long long>& w) {
    // priority_queue in C++ is a max-heap by default: top() is the heaviest bag.
    priority_queue<long long> heap(w.begin(), w.end());
    int rounds = 0;
    while (heap.size() >= 2) {
        long long x = heap.top();  // the heaviest bag
        heap.pop();
        long long y = heap.top();  // the second heaviest, y <= x
        heap.pop();
        rounds++;  // viz: pick
        if (x == y) {
            continue;  // viz: equal
        }
        heap.push(x - y);  // viz: back
    }
    long long last = heap.empty() ? 0 : heap.top();
    return {rounds, last};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    auto res = millBags(w);
    cout << res.first << ' ' << res.second << '\n';
    return 0;
}
