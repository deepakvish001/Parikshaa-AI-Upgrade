#include <bits/stdc++.h>
using namespace std;

long long cheapestShift(const vector<long long>& a, const vector<int>& w, const vector<int>& l, const vector<int>& r) {
    priority_queue<pair<long long, int>> left;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> right;
    long long addLeft = 0, addRight = 0, cost = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (i) {
            addLeft += l[i - 1];
            addRight += r[i - 1];
        }
        long long x = a[i];
        left.push({x - addLeft, w[i]});
        int need = w[i];
        while (need > 0) {
            auto [key, have] = left.top();
            left.pop();
            long long top = key + addLeft;
            int take = ::min(have, need);
            cost += take * (top - x);  // viz: falling
            right.push({top - addRight, take});
            if (have > take) left.push({key, have - take});
            need -= take;
        }
        right.push({x - addRight, w[i]});
        need = w[i];
        while (need > 0) {
            auto [key, have] = right.top();
            right.pop();
            long long bottom = key + addRight;
            int take = ::min(have, need);
            cost += take * (x - bottom);  // viz: rising
            left.push({bottom - addLeft, take});
            if (have > take) right.push({key, have - take});
            need -= take;
        }
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    vector<int> w(n), l(n - 1), r(n - 1);
    for (int i = 0; i < n; i++) cin >> a[i] >> w[i];
    for (int i = 0; i + 1 < n; i++) cin >> l[i] >> r[i];
    cout << cheapestShift(a, w, l, r) << '\n';
    return 0;
}
