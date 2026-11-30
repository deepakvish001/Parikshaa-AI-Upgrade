#include <bits/stdc++.h>
using namespace std;

// Return how many numbers in a are even.
int countEven(const vector<int>& a) {
    int even = 0;
    // TODO: your code here
    return even;
}

// Return how many numbers in a are odd.
int countOdd(const vector<int>& a) {
    int odd = 0;
    // TODO: your code here
    return odd;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countEven(a) << ' ' << countOdd(a) << '\n';
    return 0;
}
