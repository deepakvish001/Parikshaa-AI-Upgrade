#include <bits/stdc++.h>
using namespace std;

// Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    // Base case: one student has no pair.
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    // Leap of faith: pairs inside each half are counted, and each half comes back sorted.
    long long inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) {
            // Equal heights never need a swap, so a tie goes left and adds nothing.
            tmp[k] = a[i];
            i++;
        } else {
            // a[j] must pass every left number still waiting: mid - i + 1 swaps.
            tmp[k] = a[j];
            inv += mid - i + 1;  // viz: cross
            j++;
        }
        k++;
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    copy(tmp.begin() + lo, tmp.begin() + hi + 1, a.begin() + lo);
    return inv;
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
        vector<int> heights(n);
        for (int& x : heights) cin >> x;
        vector<int> tmp(n);
        // Shortest first: pairs with heights[i] > heights[j]. The counts can pass 2^31 - 1: long long.
        vector<int> work = heights;
        long long up = countInversions(work, tmp, 0, n - 1);
        // Tallest first: pairs with heights[i] < heights[j], which are the inversions of the negated heights.
        vector<int> neg(n);
        for (int k = 0; k < n; k++) neg[k] = -heights[k];
        long long down = countInversions(neg, tmp, 0, n - 1);  // viz: answer
        out += to_string(up) + " " + to_string(down) + "\n";
    }
    cout << out;
    return 0;
}
