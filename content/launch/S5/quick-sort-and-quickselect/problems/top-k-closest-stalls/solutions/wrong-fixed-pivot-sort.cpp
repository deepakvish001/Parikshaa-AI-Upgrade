#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts ALL n keys with a hand-written quick sort whose pivot is always the last key of
// the range (Lomuto). When the keys arrive already in order (home at one end of the road, stalls
// listed from near to far) or all equal (every stall at one spot), each call peels off one key:
// about n^2 / 2 = 2.45 * 10^9 comparisons for n = 7 * 10^4, and a recursion n calls deep.
typedef pair<long long, int> Key;

void quickSort(vector<Key>& s, int lo, int hi) {
    if (lo >= hi) return;
    Key pivot = s[hi];
    int i = lo;
    for (int j = lo; j < hi; j++)
        if (s[j] < pivot) std::swap(s[i++], s[j]);
    std::swap(s[i], s[hi]);
    quickSort(s, lo, i - 1);
    quickSort(s, i + 1, hi);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h, k;
    cin >> n >> h >> k;
    vector<Key> s(n);
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;
        s[i] = {llabs((long long)p - h), p};
    }
    quickSort(s, 0, n - 1);
    for (int i = 0; i < k; i++) cout << (i ? " " : "") << s[i].second;
    cout << "\n";
    return 0;
}
