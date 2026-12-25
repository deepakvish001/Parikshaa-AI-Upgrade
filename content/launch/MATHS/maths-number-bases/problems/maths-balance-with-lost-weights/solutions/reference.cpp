#include <bits/stdc++.h>
using namespace std;

// lost has the lost exponents, w the parcel weights. Return the answers in order.
vector<long long> nextWeights(const vector<int>& lost, const vector<long long>& w) {
    bool broken[36] = {false};
    for (int e : lost) broken[e] = true;
    vector<long long> res;
    for (long long x : w) {
        int d[36] = {0};
        long long v = x;
        for (int j = 0; v > 0; j++) {
            int r = (int)(v % 3);
            if (r == 2) r = -1;
            d[j] = r;  // viz: digit
            v = (v - r) / 3;
        }
        int top = -1;
        for (int k = 0; k < 31; k++)
            if (broken[k] && d[k] != 0) top = k;
        if (top >= 0) {
            int p = top;
            if (d[top] == -1) {
                d[p] = 0;
            } else {
                p = top + 1;
                while (broken[p] || d[p] == 1) p++;
                d[p]++;
            }
            for (int k = 0; k < p; k++) d[k] = broken[k] ? 0 : -1;
            x = 0;
            long long power = 1;
            for (int k = 0; k < 36; k++) {
                x += d[k] * power;
                power *= 3;
            }
        }
        res.push_back(x);  // viz: answer
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, t;
    cin >> m >> t;
    vector<int> lost(m);
    for (int& e : lost) cin >> e;
    vector<long long> w(t);
    for (auto& v : w) cin >> v;
    for (long long v : nextWeights(lost, w)) cout << v << '\n';
    return 0;
}
