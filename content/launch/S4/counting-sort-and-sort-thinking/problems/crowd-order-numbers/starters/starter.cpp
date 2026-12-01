#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // the item codes on the slips
    for (auto &x : a) cin >> x;
    string out;
    // TODO: every code, most frequent first, ties by the smaller code, each as often as it appears
    cout << out << '\n';
    return 0;
}
