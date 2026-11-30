#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000;

// Return the number from a with the smallest count (only numbers that appear count).
// On a tie, return the smallest such number.
int leastCommon(const vector<int>& a) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << leastCommon(a) << '\n';
    return 0;
}
