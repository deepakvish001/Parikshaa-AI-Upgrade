#include <bits/stdc++.h>
using namespace std;

// left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
int longestZigzag(int n, const vector<int>& left, const vector<int>& right) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << longestZigzag(n, left, right) << '\n';
    return 0;
}
