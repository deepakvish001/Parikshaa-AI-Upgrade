#include <bits/stdc++.h>
using namespace std;

// Bug: after sorting, it compares each student with the previous student's REQUESTED room
// (need = a[i] + 1) instead of the room that student actually got (need = target + 1), so a
// cascade of pushes is cut short and 2 students can end in the same room.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    long long need = 0, moves = 0;
    for (int i = 0; i < n; i++) {
        long long target = max(a[i], need);
        moves += target - a[i];
        need = a[i] + 1;
    }
    cout << moves << '\n';
    return 0;
}
