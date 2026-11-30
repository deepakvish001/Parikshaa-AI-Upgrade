#include <bits/stdc++.h>
using namespace std;

int calls = 0;

// Largest value in a[lo..hi]. Trust both halves, then compare two numbers.
int bestOf(const vector<int>& a, int lo, int hi) {
    calls++;
    if (lo == hi) return a[lo];               // one item: it is the largest
    int mid = (lo + hi) / 2;
    int left = bestOf(a, lo, mid);
    int right = bestOf(a, mid + 1, hi);
    return left > right ? left : right;
}

int main() {
    vector<int> a = {4, 17, 8, 2, 23, 5, 11};
    cout << bestOf(a, 0, (int)a.size() - 1) << "\n";
    cout << "calls = " << calls << "\n";      // 2n - 1 = 13
    return 0;
}
