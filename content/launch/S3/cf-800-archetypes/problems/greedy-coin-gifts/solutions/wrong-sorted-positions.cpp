#include <bits/stdc++.h>
using namespace std;

// WRONG: sorts the prices themselves, so the original positions are lost.
// It counts k correctly but prints positions 1..k of the sorted list, which are other gifts.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long B;
        cin >> n >> B;
        vector<long long> p(n);
        for (auto &x : p) cin >> x;
        sort(p.begin(), p.end());
        long long total = 0;
        int k = 0;
        while (k < n && total + p[k] <= B) total += p[k++];
        out += to_string(k);
        for (int j = 0; j < k; j++) out += " " + to_string(j + 1);
        out += "\n";
    }
    cout << out;
    return 0;
}
