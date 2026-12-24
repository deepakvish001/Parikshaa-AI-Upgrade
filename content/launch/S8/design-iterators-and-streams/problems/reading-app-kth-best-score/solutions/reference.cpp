#include <bits/stdc++.h>
using namespace std;

struct PrizeLine {
    int k;
    priority_queue<int, vector<int>, greater<int>> best;
    PrizeLine(int k) : k(k) {}
    int add(int p) {
        best.push(p);
        if ((int)best.size() > k) best.pop();
        return (int)best.size() == k ? best.top() : -1;  // viz: add
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    PrizeLine contest(k);
    while (q--) {
        int p;
        cin >> p;
        cout << contest.add(p) << '\n';
    }
    return 0;
}
