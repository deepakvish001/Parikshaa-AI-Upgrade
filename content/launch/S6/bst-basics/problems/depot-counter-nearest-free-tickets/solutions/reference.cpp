#include <bits/stdc++.h>
using namespace std;

// Return {low, high} for one passenger, -1 where there is none.
pair<int, int> nearTickets(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, int x) {
    int node = 1, low = -1, high = -1;
    while (node != 0) {
        int here = val[node];  // viz: look
        if (here == x) return {x, x};
        if (here < x) {
            low = here;
            node = right[node];
        } else {
            high = here;
            node = left[node];
        }
    }
    return {low, high};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int q;
    cin >> q;
    while (q--) {
        int x;
        cin >> x;
        auto [low, high] = nearTickets(n, val, left, right, x);
        cout << low << ' ' << high << '\n';
    }
    return 0;
}
