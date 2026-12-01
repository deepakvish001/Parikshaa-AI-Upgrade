#include <bits/stdc++.h>
using namespace std;

// Wrong: quickselect with a fixed pivot, always the last item of the range (Lomuto).
// On a sorted range the pivot is always the largest item, so each round removes only that one
// item. Asking for the smallest of 20000 sorted values takes about 2 * 10^8 steps, and 50 such
// queries take about 10^10 steps: far past the time limit.
long long selectLast(vector<long long>& b, int idx) {
    int lo = 0, hi = (int)b.size() - 1;
    while (true) {
        long long pivot = b[hi];
        int i = lo;
        for (int j = lo; j < hi; j++) {
            if (b[j] < pivot) swap(b[i++], b[j]);
        }
        swap(b[i], b[hi]);
        if (idx == i) return b[i];
        if (idx < i) hi = i - 1;
        else lo = i + 1;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    while (q--) {
        int l, r, k;
        cin >> l >> r >> k;
        vector<long long> b(a.begin() + (l - 1), a.begin() + r);
        cout << selectLast(b, (int)b.size() - k) << '\n';
    }
    return 0;
}
