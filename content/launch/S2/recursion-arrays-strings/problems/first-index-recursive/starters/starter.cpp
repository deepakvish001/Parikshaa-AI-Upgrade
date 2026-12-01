#include <bits/stdc++.h>
using namespace std;

// Return the first index j >= i with a[j] == x, or -1 if there is none. Use recursion, no loop.
// Base cases: i == a.size() (not found), a[i] == x (found). Otherwise ask firstIndex(a, i + 1, x).
int firstIndex(const vector<long long>& a, int i, long long x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        out += to_string(firstIndex(a, 0, x)) + "\n";
    }
    cout << out;
    return 0;
}
