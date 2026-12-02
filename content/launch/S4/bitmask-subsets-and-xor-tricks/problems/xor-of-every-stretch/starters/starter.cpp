#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        long long s1 = 0, s2 = 0;
        // TODO: s1 = XOR of the checksums of all stretches, s2 = XOR of a[i] ^ a[j] over pairs
        out += to_string(s1) + " " + to_string(s2) + "\n";
    }
    cout << out;
    return 0;
}
