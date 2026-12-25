#include <bits/stdc++.h>
using namespace std;

// cost[i] is the gas at degree i (cost[0] is not used). Return the pairs {X, Y}.
vector<pair<long long, long long>> bestPlans(const vector<long long>& price, const vector<long long>& cost,
                                             const vector<int>& starts) {
    int n = (int)price.size() - 1;
    vector<long long> h(n + 1, 0), y(n + 1);
    for (int i = 1; i < n; i++) h[i + 1] = 2 * h[i] - h[i - 1] + (i + 1 < n ? cost[i + 1] : 0) + cost[i - 1];
    for (int i = 0; i <= n; i++) y[i] = price[i] - h[i];
    vector<int> hull;
    for (int i = 0; i <= n; i++) {
        if (price[i] < 0) continue;
        while (hull.size() > 1) {
            int a = hull[hull.size() - 2], b = hull.back();
            if ((y[b] - y[a]) * (i - b) > (y[i] - y[b]) * (b - a)) break;
            hull.pop_back();
        }
        hull.push_back(i);  // viz: site
    }
    vector<pair<long long, long long>> answer;
    for (int s : starts) {
        int at = lower_bound(hull.begin(), hull.end(), s) - hull.begin();
        int b = hull[at];
        if (b == s) {
            answer.push_back({price[s], 1});
            continue;
        }
        int a = hull[at - 1];
        long long top = (y[a] + h[s]) * (b - a) + (y[b] - y[a]) * (s - a), below = b - a;
        long long g = std::__gcd(top < 0 ? -top : top, below);
        answer.push_back({top / g, below / g});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> price(n + 1), cost(n, 0);
    for (auto& x : price) cin >> x;
    for (int i = 1; i < n; i++) cin >> cost[i];
    vector<int> starts(q);
    for (int& s : starts) cin >> s;
    for (auto [x, y] : bestPlans(price, cost, starts)) cout << x << ' ' << y << '\n';
    return 0;
}
