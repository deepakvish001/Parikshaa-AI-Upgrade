#include <bits/stdc++.h>
using namespace std;

vector<int> xthOrder(int n, long long x) {
    const int top = 20;
    long long ways[21][21] = {{1}};
    for (int m = 1; m <= top; m++) {
        ways[m][0] = m * ways[m - 1][0];
        for (int f = 1; f <= m; f++) ways[m][f] = ways[m][f - 1] - ways[m - 1][f - 1];
    }
    if (n <= top && ways[n][n] < x) return {};
    vector<char> used(n + 3, 0);
    vector<int> order;
    int low = 1;
    for (int hook = 1; hook <= n; hook++) {
        int left = n - hook, bell = 0;
        while (used[low]) low++;
        if (left > top) {
            bell = low;
            if (bell == hook) {
                bell++;
                while (used[bell]) bell++;
            }
        } else {
            vector<int> free;
            int later = 0;
            for (int b = low; b <= n; b++)
                if (!used[b]) {
                    free.push_back(b);
                    later += b > hook;
                }
            for (int candidate : free) {
                if (candidate == hook) continue;
                bell = candidate;
                long long block = ways[left][later - (candidate > hook)];
                if (x <= block) break;
                x -= block;  // viz: skip
            }
        }
        used[bell] = 1;
        order.push_back(bell);  // viz: put
    }
    return order;
}

int main() {
    int n;
    long long x;
    cin >> n >> x;
    vector<int> order = xthOrder(n, x);
    if (order.empty()) cout << -1;
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
