#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long jodis = 0;
    // TODO: count the different pairs of numbers {u, v}, u <= v, with u + v = t
    cout << jodis << '\n';
    return 0;
}
