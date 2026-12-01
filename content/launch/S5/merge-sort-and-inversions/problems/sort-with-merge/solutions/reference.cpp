#include <bits/stdc++.h>
using namespace std;

// Sorts a[lo..hi] (both ends included) and returns the number of jumps inside it.
long long sortCount(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    // Base case: one number is already sorted, and it has no jumps.
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    // Leap of faith: both halves come back sorted, with their own jumps counted.
    long long jumps = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid + 1, hi);
    // Merge a[lo..mid] and a[mid+1..hi] into tmp[lo..hi].
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) {
            // A tie goes to the left half: that is not a jump.
            tmp[k] = a[i];
            i++;
        } else {
            // A right number goes first while left numbers still wait: one jump.
            tmp[k] = a[j];
            jumps++;  // viz: jump
            j++;
        }
        k++;
    }
    // Copy the leftover of whichever half is not empty (no comparisons, so no jumps).
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    copy(tmp.begin() + lo, tmp.begin() + hi + 1, a.begin() + lo);  // viz: merged
    return jumps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    vector<long long> tmp(n);  // one buffer, made once and shared by every merge
    long long jumps = sortCount(a, tmp, 0, n - 1);
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';
    out += to_string(jumps);
    out += '\n';
    cout << out;
    return 0;
}
