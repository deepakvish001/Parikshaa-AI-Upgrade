#include <bits/stdc++.h>
using namespace std;

mt19937 rng(12345);

// Wrong: quickselect with a random pivot but a two-way (Lomuto) split. Items equal to the
// pivot all go to one side. When a range holds 20000 equal values, every pivot is that value,
// it lands at the left end, and each round removes one item: about 2 * 10^8 steps per query.
long long selectTwoWay(vector<long long>& b, int idx) {
    int lo = 0, hi = (int)b.size() - 1;
    while (true) {
        swap(b[lo + (int)(rng() % (unsigned)(hi - lo + 1))], b[hi]);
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
        cout << selectTwoWay(b, (int)b.size() - k) << '\n';
    }
    return 0;
}
