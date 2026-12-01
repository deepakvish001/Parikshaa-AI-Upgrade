#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());   // requested rooms, smallest first
    long long need = 0;    // the smallest room the next student may get (every room below it is taken)
    long long moves = 0;   // pushes so far
    for (int i = 0; i < n; i++) {
        long long target = max(a[i], need);   // the student's own room, or the first free room above
        moves += target - a[i];
        need = target + 1;   // viz: room
    }
    cout << moves << '\n';
    return 0;
}
