#include <bits/stdc++.h>
using namespace std;

const long long NO_PRICE = LLONG_MAX;  // bigger than every real price

// Return the second lowest DISTINCT price in a, or -1 if every price is the same.
long long secondLowest(const vector<long long>& a) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long answer = secondLowest(a);
    if (answer == -1) cout << "NONE\n";
    else cout << answer << '\n';
    return 0;
}
