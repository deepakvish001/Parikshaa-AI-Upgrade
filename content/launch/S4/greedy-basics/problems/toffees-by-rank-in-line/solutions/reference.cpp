#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n);
    for (auto& x : marks) cin >> x;
    // left[i]: toffees child i needs because of the children on its left
    vector<int> left(n, 1), right(n, 1);
    for (int i = 1; i < n; i++) {
        left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;   // viz: left
    }
    // right[i]: toffees child i needs because of the children on its right
    for (int i = n - 2; i >= 0; i--) {
        right[i] = (marks[i] > marks[i + 1]) ? right[i + 1] + 1 : 1;   // viz: right
    }
    // each child gets the larger of the 2 needs; the total can pass 2^31 - 1
    long long total = 0;
    for (int i = 0; i < n; i++) total += max(left[i], right[i]);
    cout << total << "\n";
    return 0;
}
