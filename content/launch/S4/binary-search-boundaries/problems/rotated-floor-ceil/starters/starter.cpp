#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);   // the weights in the order of the stand: a sorted list, turned at 1 point
    for (auto &v : a) cin >> v;
    // TODO: prepare what you need from a here
    string out;
    while (q--) {
        long long x;
        cin >> x;
        long long fl = 0, ce = 0;   // TODO: the heaviest weight <= x and the lightest weight >= x, or -1
        out += to_string(fl) + " " + to_string(ce) + "\n";
    }
    cout << out;
    return 0;
}
