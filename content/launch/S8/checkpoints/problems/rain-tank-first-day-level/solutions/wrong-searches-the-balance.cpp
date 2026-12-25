#include <bits/stdc++.h>
using namespace std;

vector<int> firstDays(const vector<int>& change, const vector<int>& asks) {
    vector<int> peak;
    int balance = 0, best = 0;
    for (int delta : change) {
        balance += delta;
        best = std::max(best, balance);
        peak.push_back(balance);  // viz: day
    }
    vector<int> out;
    for (int x : asks) {
        int at = lower_bound(peak.begin(), peak.end(), x) - peak.begin();  // viz: ask
        out.push_back(at < (int)peak.size() ? at + 1 : -1);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> change(n), asks(q);
    for (int& v : change) cin >> v;
    for (int& v : asks) cin >> v;
    vector<int> out = firstDays(change, asks);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
