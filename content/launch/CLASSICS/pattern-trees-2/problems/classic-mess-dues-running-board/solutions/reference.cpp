#include <bits/stdc++.h>
using namespace std;

// left[i] and right[i] are the children of record i, 0 for none. Return the new values at 1..n.
vector<long long> greaterSum(int n, const vector<int>& key, const vector<int>& left, const vector<int>& right) {
    vector<long long> value(n + 1, 0);
    vector<int> waiting;
    long long total = 0;
    int node = 1;
    while (!waiting.empty() || node) {
        while (node) {
            waiting.push_back(node);  // viz: wait
            node = right[node];
        }
        node = waiting.back();
        waiting.pop_back();
        total += key[node];
        value[node] = total;  // viz: give
        node = left[node];
    }
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> key(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> key[i];
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    vector<long long> value = greaterSum(n, key, left, right);
    for (int i = 1; i <= n; i++) cout << value[i] << (i < n ? ' ' : '\n');
    return 0;
}
