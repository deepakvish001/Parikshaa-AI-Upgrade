#include <bits/stdc++.h>
using namespace std;

// Return the stones in order, or {-1}.
vector<int> heaviestOrder(int n, long long total) {
    if (total < n || total > (long long)n * (n + 1) / 2) return {-1};
    long long need = total - n;
    int lo = 1, hi = n;
    vector<int> order;
    for (long long left = n; left >= 2; left--) {
        long long run = lo - 1;
        long long most = (left - 1) * run + (left - 1) * (left - 2) / 2;
        long long extra = need - most;
        if (extra <= 0) {
            order.push_back(hi);  // viz: heavy
            hi--;
            need -= run;
        } else if (extra < left - 1) {
            int pick = hi - (int)extra;
            order.push_back(pick);  // viz: middle
            for (int stone = lo; stone <= hi; stone++)
                if (stone != pick) order.push_back(stone);  // viz: rest
            return order;
        } else {
            order.push_back(lo);  // viz: light
            lo++;
            need -= run + 1;
        }
    }
    order.push_back(lo);
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long total;
    cin >> n >> total;
    vector<int> order = heaviestOrder(n, total);
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
