#include <bits/stdc++.h>
using namespace std;

vector<int> buildQueue(int n, long long s) {
    long long low = 1LL * n * (n + 1) / 2;
    if (s < low || s > 1LL * n * n) return {};
    long long extra = s - low;
    vector<int> order;
    if (extra == 0) {
        for (int t = 1; t <= n; t++) order.push_back(t);
        return order;
    }
    long long width = 2;
    while (width * (width - 1) / 2 < extra) width++;  // viz: grow
    int start = n - width + 1;
    int first = start + extra - (width - 1) * (width - 2) / 2;
    for (int t = 1; t < start; t++) order.push_back(t);
    order.push_back(first);
    if (first != n) order.push_back(n);
    for (int t = start; t < n; t++)
        if (t != first) order.push_back(t);
    return order;  // viz: tail
}

int main() {
    int n;
    long long s;
    cin >> n >> s;
    vector<int> order = buildQueue(n, s);
    if (order.empty()) cout << -1;
    for (int i = 0; i < (int)order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
