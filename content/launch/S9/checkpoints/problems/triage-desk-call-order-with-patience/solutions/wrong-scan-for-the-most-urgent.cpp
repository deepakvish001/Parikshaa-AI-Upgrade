#include <bits/stdc++.h>
using namespace std;

// u[i] is the urgency of patient i + 1. Return the patient numbers in call order.
vector<int> callOrder(int k, const vector<int>& u) {
    int n = u.size();
    priority_queue<pair<int, int>> heap;
    for (int i = 0; i < n; i++) heap.push({u[i], -i});
    vector<char> called(n, 0);
    vector<int> order;
    int first = 0;
    for (int t = 0; t < n; t++) {
        while (called[first]) first++;
        int who;
        if (t - first >= k) {
            who = first;  // viz: forced
        } else {
            who = first;
            for (int i = first + 1; i < n; i++)
                if (!called[i] && u[i] > u[who]) who = i;
        }
        called[who] = 1;
        order.push_back(who + 1);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> u(n);
    for (int& x : u) cin >> x;
    for (int x : callOrder(k, u)) cout << x << ' ';
    cout << '\n';
    return 0;
}
