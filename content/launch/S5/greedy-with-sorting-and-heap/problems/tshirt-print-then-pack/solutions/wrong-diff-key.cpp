#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts by print - pack, smallest first ("the orders that feed the table most go first"),
// the key that works for splitting into two groups. Here it fails: on (1, 2) (2, 4) it puts (2, 4)
// first and finishes at 8 instead of 7.
long long fastestFinish(const vector<long long>& printTime, const vector<long long>& packTime) {
    int n = printTime.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int x, int y) {
        return printTime[x] - packTime[x] < printTime[y] - packTime[y];
    });
    long long printer = 0, packer = 0;
    for (int i : order) {
        printer += printTime[i];
        packer = max(packer, printer) + packTime[i];
    }
    return packer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> printTime(n), packTime(n);
        for (int i = 0; i < n; i++) cin >> printTime[i] >> packTime[i];
        cout << fastestFinish(printTime, packTime) << '\n';
    }
    return 0;
}
