#include <bits/stdc++.h>
using namespace std;

// a[i] commits and cap b[i] for each branch. Return the number of winning first moves.
int winningMoves(const vector<int>& a, const vector<int>& b) {
    int total = 0;
    for (size_t i = 0; i < a.size(); i++) total ^= a[i] % (b[i] + 1);
    if (total == 0) return 0;
    int count = 0;
    for (size_t i = 0; i < a.size(); i++) {
        int g = a[i] % (b[i] + 1);
        int t = g ^ total;  // viz: branch
        if (t < g || (t <= b[i] && a[i] > b[i])) count++;
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << winningMoves(a, b) << '\n';
    return 0;
}
