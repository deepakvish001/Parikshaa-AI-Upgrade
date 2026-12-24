#include <bits/stdc++.h>
using namespace std;

int bestPay(const vector<int>& t, const vector<int>& d, const vector<int>& p) {
    int n = t.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return d[a] < d[b]; });
    int top = *max_element(d.begin(), d.end());
    vector<int> own(top + 1, 0), lent(top + 1, 0);
    for (int i : order) {
        int need = t[i], due = d[i], pay = p[i];  // viz: order
        for (int x = due; x >= need; x--) lent[x] = max(lent[x], lent[x - need] + pay);
        if (need <= due)
            for (int x = 0; x <= top; x++) lent[x] = max(lent[x], own[x] + pay);
        for (int x = due; x >= need; x--) own[x] = max(own[x], own[x - need] + pay);
    }
    return max(*max_element(own.begin(), own.end()), *max_element(lent.begin(), lent.end()));
}

int main() {
    int n;
    cin >> n;
    vector<int> t(n), d(n), p(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> p[i];
    cout << bestPay(t, d, p) << '\n';
    return 0;
}
