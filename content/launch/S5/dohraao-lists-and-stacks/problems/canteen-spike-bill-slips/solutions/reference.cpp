#include <bits/stdc++.h>
using namespace std;

// The spike is a stack. slips[i] is the i-th slip from the bottom; the top is the last cell.
// pre[i] is the total of the bottom i slips, so pre[0] = 0 and pre has one cell more than slips.
// Totals reach about 6 * 10^13, so pre holds long long.
vector<long long> slips;
vector<long long> pre(1, 0);

void pushSlip(long long x) {
    slips.push_back(x);
    pre.push_back(pre.back() + x);
    long long worth = pre.back();  // viz: push
    (void)worth;
}

void pullSlip() {
    if (slips.empty()) return;  // an empty spike: nothing happens
    long long x = slips.back();
    slips.pop_back();
    size_t left = slips.size();  // viz: pull
    (void)x; (void)left;
    pre.pop_back();  // the total of the bottom slips below it does not change
}

long long topTotal(long long k) {
    long long s = (long long)slips.size();
    long long take = min(k, s);  // fewer than k slips: take all of them
    long long ans = pre[s] - pre[s - take];  // viz: ask
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        char c;
        cin >> c;
        if (c == '+') {
            long long x;
            cin >> x;
            pushSlip(x);
        } else if (c == '-') {
            pullSlip();
        } else {
            long long k;
            cin >> k;
            out += to_string(topTotal(k));
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
