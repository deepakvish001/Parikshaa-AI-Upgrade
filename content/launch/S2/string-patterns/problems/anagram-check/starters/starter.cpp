#include <bits/stdc++.h>
using namespace std;

// Return true if a and b use the same letters, each the same number of times, in any order.
bool isAnagram(const string& a, const string& b) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        out += isAnagram(a, b) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
