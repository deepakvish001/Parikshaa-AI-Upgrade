#include <algorithm>
#include <functional>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> seatRange(const vector<int>& score, int lo, int hi) {
    int many = 0, seat = 0;
    for (size_t i = 0; i < score.size(); i++) {
        if (score[i] >= lo && score[i] <= hi) {
            many++;
            if (seat == 0) seat = int(i) + 1;
        }
    }
    return {many, seat};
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
