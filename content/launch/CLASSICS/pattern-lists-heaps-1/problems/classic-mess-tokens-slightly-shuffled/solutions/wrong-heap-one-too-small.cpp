#include <bits/stdc++.h>
using namespace std;

// Every token is at most k places from its sorted place. Return the sorted list.
vector<int> sortNearly(int n, int k, const vector<int>& tokens) {
    priority_queue<int, vector<int>, greater<int>> heap;
    vector<int> res;
    res.reserve(n);
    for (int x : tokens) {
        heap.push(x);  // viz: add
        if ((int)heap.size() >= max(k, 1)) {
            res.push_back(heap.top());  // viz: take
            heap.pop();
        }
    }
    while (!heap.empty()) {
        res.push_back(heap.top());
        heap.pop();
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> tokens(n);
    for (int& x : tokens) cin >> x;
    vector<int> res = sortNearly(n, k, tokens);
    for (int i = 0; i < (int)res.size(); i++) cout << (i ? " " : "") << res[i];
    cout << '\n';
    return 0;
}
