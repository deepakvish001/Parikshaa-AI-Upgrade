#include <bits/stdc++.h>
using namespace std;

// left[i] and right[i] are the juniors of student i, 0 for none.
bool isComplete(int n, const vector<int>& left, const vector<int>& right) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << (isComplete(n, left, right) ? "YES" : "NO") << '\n';
    return 0;
}
