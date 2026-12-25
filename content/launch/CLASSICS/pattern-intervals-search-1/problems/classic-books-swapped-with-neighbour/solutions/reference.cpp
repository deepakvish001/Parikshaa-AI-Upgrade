#include <bits/stdc++.h>
using namespace std;

// shelf holds the codes as they stand now. Return the place from 1, or -1.
int findBook(const vector<int>& shelf, int code) {
    int low = 0, high = (int)shelf.size() - 1;
    while (low <= high) {
        int mid = (low + high) / 2;  // viz: probe
        for (int at : {mid, mid - 1, mid + 1}) {
            if (at >= low && at <= high && shelf[at] == code) return at + 1;
        }
        if (code < shelf[mid]) high = mid - 2;
        else low = mid + 2;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> shelf(n);
    for (int& x : shelf) cin >> x;
    while (q--) {
        int code;
        cin >> code;
        cout << findBook(shelf, code) << '\n';
    }
    return 0;
}
