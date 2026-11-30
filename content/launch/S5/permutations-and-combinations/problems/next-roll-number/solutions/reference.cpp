#include <bits/stdc++.h>
using namespace std;

// Written by hand. (std::next_permutation does the same: it returns false and leaves the
// smallest order when it wraps; the editorial shows it.)
bool nextOrder(vector<long long>& a) {
    int n = a.size();
    // 1. Pivot: walk from the right while the values do not go up. The tail after i is non-increasing.
    int i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) {
        i--;  // viz: scan
    }
    if (i >= 0) {
        // 2. Swap the pivot with the rightmost value that is bigger than it
        //    (in a non-increasing tail that is the smallest bigger value).
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        std::swap(a[i], a[j]);  // viz: swap
    }
    // 3. Reverse the tail after i, so it becomes as small as possible (increasing).
    //    With no pivot (i = -1) this reverses the whole array: the smallest order, the wrap.
    int lo = i + 1, hi = n - 1;
    while (lo < hi) {
        std::swap(a[lo], a[hi]);  // viz: rev
        lo++;
        hi--;
    }
    bool found = i >= 0;  // viz: done
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        bool found = nextOrder(a);
        out += found ? "next" : "wrapped";
        for (long long x : a) out += " " + to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
