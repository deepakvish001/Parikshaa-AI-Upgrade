#include <bits/stdc++.h>
using namespace std;

// Return {served, left over}.
pair<int, long long> homesServed(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, long long big) {
    int w = (int)big;
    vector<int> stack;
    int node = 1, served = 0;
    while (!stack.empty() || node) {
        while (node) {
            stack.push_back(node);
            node = left[node];
        }
        node = stack.back();
        stack.pop_back();
        if (val[node] > w) {  // viz: home
            break;
        }
        w -= val[node];
        served++;
        node = right[node];
    }
    return {served, w};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    long long w;
    cin >> w;
    auto [served, rest] = homesServed(n, val, left, right, w);
    cout << served << ' ' << rest << '\n';
    return 0;
}
