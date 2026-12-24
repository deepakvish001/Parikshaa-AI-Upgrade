#include <bits/stdc++.h>
using namespace std;

int bestSeason(int n, const vector<int>& comedy, const vector<int>& drama) {
    int off = 0, com = 0, dra = 0;
    for (int i = 0; i < n; i++) {
        int newOff = max({off, com, dra});
        int newCom = comedy[i] + max({off, com, dra});
        int newDra = drama[i] + max({off, com, dra});
        off = newOff, com = newCom, dra = newDra;  // viz: night
    }
    return max({off, com, dra});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> comedy(n), drama(n);
    for (int& v : comedy) cin >> v;
    for (int& v : drama) cin >> v;
    cout << bestSeason(n, comedy, drama) << '\n';
    return 0;
}
