#include <bits/stdc++.h>
using namespace std;

// Return one locker number for every lucky number in asks.
vector<int> freeLockers(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, const vector<int>& asks) {
    vector<int> a, stack;
    int node = 1;
    while (!stack.empty() || node) {
        while (node) {
            stack.push_back(node);
            node = left[node];
        }
        node = stack.back();
        stack.pop_back();
        a.push_back(val[node]);
        node = right[node];
    }
    vector<int> after(n);
    for (int i = n - 1; i >= 0; i--) {
        bool joined = i + 1 < n && a[i + 1] == a[i] + 1;
        after[i] = joined ? after[i + 1] : a[i] + 1;  // viz: run
    }
    vector<int> out;
    for (int x : asks) {
        int i = lower_bound(a.begin(), a.end(), x) - a.begin();
        out.push_back(i < n && a[i] == x ? after[i] : x);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int q;
    cin >> q;
    vector<int> asks(q);
    for (int& x : asks) cin >> x;
    for (int v : freeLockers(n, val, left, right, asks)) cout << v << ' ';
    cout << '\n';
    return 0;
}
