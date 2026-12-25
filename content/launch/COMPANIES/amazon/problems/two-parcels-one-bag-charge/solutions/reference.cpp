#include <bits/stdc++.h>
using namespace std;

long long minBagCharge(vector<int>& w, int limit) {
    sort(w.rbegin(), w.rend());
    vector<int> alone;
    long long charge = 0;
    for (int x : w) {
        if (!alone.empty() && alone.back() + x <= limit) { // viz: see
            alone.pop_back();
        } else {
            alone.push_back(x);
            charge += x;
        }
    }
    return charge;
}

int main() {
    int n, limit;
    cin >> n >> limit;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << minBagCharge(w, limit) << endl;
}
