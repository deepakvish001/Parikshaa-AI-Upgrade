#include <bits/stdc++.h>
using namespace std;

// Return the second highest DISTINCT score in a, or LLONG_MIN if every score is equal
// (main prints NONE for LLONG_MIN). Use one walk with two variables.
long long secondHighest(const vector<long long>& a) {
    // TODO: your code here
    return LLONG_MIN;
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
        for (int i = 0; i < n; i++) cin >> a[i];
        long long answer = secondHighest(a);
        if (answer == LLONG_MIN) out += "NONE";
        else out += to_string(answer);
        out += '\n';
    }
    cout << out;
    return 0;
}
