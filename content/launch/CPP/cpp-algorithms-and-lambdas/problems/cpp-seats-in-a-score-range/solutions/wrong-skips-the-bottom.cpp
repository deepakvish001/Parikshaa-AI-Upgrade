#include <algorithm>
#include <functional>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> seatRange(const vector<int>& score, int lo, int hi) {
    auto first = lower_bound(score.begin(), score.end(), hi, greater<int>());
    auto last = lower_bound(first, score.end(), lo, greater<int>());
    if (first == last) return {0, 0};
    return {int(last - first), int(first - score.begin()) + 1};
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
