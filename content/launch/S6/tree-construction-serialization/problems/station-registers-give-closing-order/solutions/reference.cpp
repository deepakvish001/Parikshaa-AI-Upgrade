#include <bits/stdc++.h>
using namespace std;

// Return the codes in closing order.
vector<int> closingOrder(const vector<int>& opening, const vector<int>& track) {
    int n = opening.size();
    vector<int> left(n + 1, 0), right(n + 1, 0), stack{opening[0]};
    int done = 0;
    for (int i = 1; i < n; i++) {
        int code = opening[i], last = 0;
        while (!stack.empty() && stack.back() == track[done]) {
            last = stack.back();
            stack.pop_back();
            done++;
        }
        if (last) right[last] = code;
        else left[stack.back()] = code;
        stack.push_back(code);  // viz: add
    }
    vector<int> order, todo{opening[0]};
    while (!todo.empty()) {
        int at = todo.back();
        todo.pop_back();
        order.push_back(at);
        if (left[at]) todo.push_back(left[at]);
        if (right[at]) todo.push_back(right[at]);
    }
    reverse(order.begin(), order.end());
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> opening(n), track(n);
    for (int& x : opening) cin >> x;
    for (int& x : track) cin >> x;
    vector<int> order = closingOrder(opening, track);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
