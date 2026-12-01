#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    string out;
    for (int t = 0; t < q; t++) {
        long long k;
        cin >> k;
        // TODO: the largest median the class can reach with at most k grace marks
        out += "0\n";
    }
    cout << out;
    return 0;
}
