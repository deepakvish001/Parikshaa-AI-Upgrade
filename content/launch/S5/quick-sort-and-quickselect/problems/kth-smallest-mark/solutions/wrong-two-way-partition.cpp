#include <bits/stdc++.h>
using namespace std;

// Wrong: quickselect with a random pivot but a two-way (Lomuto) partition: marks equal to the
// pivot all go to the right side. When every mark is the same, each round removes only the
// pivot itself, so one question costs about n^2 / 2 steps.
unsigned long long seed = 7;
int rnd(int m) {
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

int kthSmallest(vector<int>& a, int k) {
    int idx = k - 1, lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        std::swap(a[lo + rnd(hi - lo + 1)], a[hi]);
        int pivot = a[hi], i = lo;
        for (int j = lo; j < hi; j++)
            if (a[j] < pivot) std::swap(a[i++], a[j]);
        std::swap(a[i], a[hi]);
        if (i == idx) return a[i];
        if (idx < i) hi = i - 1;
        else lo = i + 1;
    }
    return a[idx];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> marks(n);
    for (int& x : marks) cin >> x;
    for (int j = 0; j < q; j++) {
        int k;
        cin >> k;
        vector<int> b = marks;
        cout << kthSmallest(b, k) << "\n";
    }
    return 0;
}
