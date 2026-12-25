#include <bits/stdc++.h>
using namespace std;

long long levelCost(const vector<int>& a, const vector<int>& up, const vector<int>& down) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    long long total = 0;
    for (size_t i = 0; i < a.size(); i++) {
        heap.push({a[i], up[i] + down[i]});  // viz: add
        int need = down[i];
        while (need > 0) {
            auto [low, w] = heap.top();
            heap.pop();
            int take = w < need ? w : need;
            total += (long long)take * (a[i] - low);  // viz: pay
            need -= take;
            if (w > take) heap.push({low, w - take});
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), up(n), down(n);
    for (int& x : a) cin >> x;
    for (int& x : up) cin >> x;
    for (int& x : down) cin >> x;
    cout << levelCost(a, up, down) << '\n';
    return 0;
}
