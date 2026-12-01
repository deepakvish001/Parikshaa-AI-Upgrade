#include <bits/stdc++.h>
using namespace std;

unsigned long long seed = 504;
int rnd(int m) {  // a small fixed random generator: a random index in 0..m-1
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

// Quickselect for the lower median: the height at 0-based index (n - 1) / 2 after sorting.
// Random pivot value v, three-way partition of a[lo..hi] into < v, == v, > v, keep only the side
// that holds the index. Expected O(n). a is reordered.
int lowerMedian(vector<int>& a) {
    int idx = ((int)a.size() - 1) / 2, lo = 0, hi = (int)a.size() - 1;
    while (true) {
        int v = a[lo + rnd(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (a[i] < v) std::swap(a[lt++], a[i++]);
            else if (a[i] > v) std::swap(a[i], a[gt--]);
            else i++;
        }
        if (idx < lt) {
            hi = lt - 1;  // viz: left
        } else if (idx <= gt) {
            return v;  // viz: found
        } else {
            lo = gt + 1;  // viz: right
        }
    }
}

// Students whose height differs from m by at most d (both ends included).
int countWithin(const vector<int>& a, int m, int d) {
    int near = 0;
    for (int h : a)
        if (abs(h - m) <= d) near++;
    return near;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, d;
        cin >> n >> d;
        vector<int> heights(n);
        for (int& h : heights) cin >> h;
        int m = lowerMedian(heights);  // reorders heights; the count does not care about order
        int near = countWithin(heights, m, d);
        out += to_string(m) + " " + to_string(near) + "\n";  // viz: near
    }
    cout << out;
    return 0;
}
