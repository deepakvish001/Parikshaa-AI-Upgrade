#include <algorithm>
#include <functional>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

// Return {number of students, first seat}, or {0, 0}. The scores go from high to low.
pair<int, int> seatRange(const vector<int>& score, int lo, int hi) {
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> score(n);
    for (int& x : score) cin >> x;
    while (q--) {
        int lo, hi;
        cin >> lo >> hi;
        pair<int, int> r = seatRange(score, lo, hi);
        cout << r.first << ' ' << r.second << '\n';
    }
    return 0;
}
