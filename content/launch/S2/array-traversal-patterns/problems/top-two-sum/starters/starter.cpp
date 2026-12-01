#include <bits/stdc++.h>
using namespace std;

// Return the sum of the two biggest values of a, taken from two different boxes.
long long topTwoSum(const vector<long long>& a) {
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
    cout << topTwoSum(a) << '\n';
    return 0;
}
