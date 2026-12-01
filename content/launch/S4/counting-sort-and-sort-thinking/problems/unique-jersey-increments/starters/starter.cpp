#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // requested rooms
    for (auto &v : a) cin >> v;
    long long moves = 0;
    // TODO: the fewest pushes so that no 2 students share a room
    cout << moves << '\n';
    return 0;
}
