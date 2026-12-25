#include <bits/stdc++.h>
using namespace std;

// queue lists the tokens from front to back. Return one group string per whistle.
vector<string> whistlePlan(int n, const vector<int>& queue) {
    vector<int> place(n + 1, 0), block(n + 1, 0);
    for (int i = 0; i < n; i++) place[queue[i]] = i;
    for (int v = 2; v <= n; v++) {
        block[v] = block[v - 1] + (place[v] < place[v - 1] ? 1 : 0);  // viz: scan
    }
    vector<string> plan;
    for (int bit = 0; block[n] >> bit; bit++) {
        string group(n, '0');
        for (int v = 1; v <= n; v++) {
            if (block[v] >> bit & 1) group[v - 1] = '1';
        }
        plan.push_back(group);  // viz: call
    }
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> queue(n);
    for (int& v : queue) cin >> v;
    vector<string> plan = whistlePlan(n, queue);
    cout << plan.size() << '\n';
    for (const string& group : plan) cout << group << '\n';
    return 0;
}
