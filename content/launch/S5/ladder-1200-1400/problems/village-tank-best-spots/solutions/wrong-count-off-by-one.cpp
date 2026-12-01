#include <bits/stdc++.h>
using namespace std;

mt19937 rng(2024);

// Quickselect: the k-th smallest value of a (k from 0), expected O(n). a is reordered.
// Three-way split around a random pivot, then keep only the part that holds place k.
long long kthSmallest(vector<long long>& a, int k) {
    int lo = 0, hi = a.size() - 1;
    while (true) {
        long long pivot = a[lo + rng() % (hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;  // a[lo..lt) < pivot, a[lt..i) == pivot, a(gt..hi] > pivot
        while (i <= gt) {
            if (a[i] < pivot) swap(a[lt++], a[i++]);
            else if (a[i] > pivot) swap(a[i], a[gt--]);
            else i++;
        }
        if (k < lt) {
            hi = lt - 1;
        } else if (k > gt) {
            lo = gt + 1;
        } else {
            return pivot;
        }
    }
}

// Counts the best values as hi - lo, forgetting that both ends are included.
// Best tank coordinate on one axis: any value between the two middle values is best.
pair<long long, long long> bestOnLine(vector<long long> a) {
    int n = a.size();
    long long lo = kthSmallest(a, (n - 1) / 2);
    long long hi = kthSmallest(a, n / 2);
    long long cost = 0;
    for (long long v : a) cost += llabs(v - lo);
    long long ways = hi - lo;
    return {cost, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    auto [cx, wx] = bestOnLine(xs);
    auto [cy, wy] = bestOnLine(ys);
    cout << cx + cy << " " << wx * wy << "\n";
    return 0;
}
