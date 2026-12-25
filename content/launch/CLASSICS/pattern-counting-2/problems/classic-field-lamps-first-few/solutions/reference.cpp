#include <bits/stdc++.h>
using namespace std;

// Return the number of neat moments.
int countMoments(int n, const vector<int>& order) {
    int largest = 0, neat = 0;
    for (int step = 1; step <= n; step++) {
        largest = max(largest, order[step - 1]);  // viz: light
        if (largest == step) neat++;
    }
    return neat;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> order(n);
    for (int& x : order) cin >> x;
    cout << countMoments(n, order) << '\n';
    return 0;
}
