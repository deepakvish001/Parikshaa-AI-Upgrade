#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);   // a[0..n-1], non-increasing
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        int k;
        cin >> k;
        int cut = 0, tied = 0;   // TODO: the cutoff for k seats and how many share it
        out += to_string(cut) + " " + to_string(tied) + "\n";
    }
    cout << out;
    return 0;
}
