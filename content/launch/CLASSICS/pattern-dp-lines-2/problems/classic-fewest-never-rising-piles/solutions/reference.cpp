#include <bits/stdc++.h>
using namespace std;

int minPiles(const vector<int>& h) {
    vector<int> tops;
    for (int x : h) {
        auto it = lower_bound(tops.begin(), tops.end(), x);
        if (it == tops.end()) tops.push_back(x);
        else *it = x;  // viz: place
    }
    return (int)tops.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << minPiles(h) << '\n';
    return 0;
}
