#include <bits/stdc++.h>
using namespace std;

// t[0] belongs to the student next to the way out.
long long totalWaiting(const vector<int>& t) {
    int latest = 0;
    long long total = 0;
    for (int x : t) {
        latest = max(latest, x);
        total += latest - x;  // viz: wait
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << totalWaiting(t) << '\n';
    return 0;
}
