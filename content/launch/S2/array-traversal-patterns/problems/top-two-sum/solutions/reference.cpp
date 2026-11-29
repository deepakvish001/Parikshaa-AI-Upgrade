#include <bits/stdc++.h>
using namespace std;

// Start from boxes 0 and 1: the bigger is first, the other is second.
// A repeat of the top score is a different player, so it can be second.
long long topTwoSum(const vector<long long>& a) {
    int n = a.size();
    long long first = a[0], second = a[1];
    if (a[1] > a[0]) {
        first = a[1];
        second = a[0];
    }
    for (int i = 2; i < n; i++) {
        if (a[i] > first) {  // viz: look
            second = first;
            first = a[i];  // viz: new-top
        } else if (a[i] > second) {
            second = a[i];  // viz: new-second
        }
    }
    return first + second;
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
