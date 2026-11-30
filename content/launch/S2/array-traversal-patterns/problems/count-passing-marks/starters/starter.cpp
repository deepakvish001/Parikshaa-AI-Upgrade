#include <bits/stdc++.h>
using namespace std;

// Return how many marks in a are at least p (a mark equal to p passes).
int countPassing(const vector<int>& a, int p) {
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
        int n, p;
        cin >> n >> p;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        out += to_string(countPassing(a, p));
        out += '\n';
    }
    cout << out;
    return 0;
}
