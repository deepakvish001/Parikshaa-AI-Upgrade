#include <bits/stdc++.h>
using namespace std;

// Return the first index j >= i with a[j] > a[j + 1], or -1 if there is none. Use recursion, no loop.
// Base case: i + 1 >= a.size() (no pair left). Equal neighbours are fine.
int firstDrop(const vector<long long>& a, int i) {
    // TODO: your code here
    return 0;
}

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
        for (auto& v : a) cin >> v;
        int d = firstDrop(a, 0);
        out += (d == -1 ? string("SORTED") : to_string(d)) + "\n";
    }
    cout << out;
    return 0;
}
