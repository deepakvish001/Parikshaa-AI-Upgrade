#include <bits/stdc++.h>
using namespace std;

mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());

// Three-way split of a[lo..hi] around the value v.
// Afterwards a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v. Returns {lt, gt}.
pair<int, int> partition3(vector<long long>& a, int lo, int hi, long long v) {
    // TODO: your code here
    return {lo, hi};
}

// Sort a[lo..hi]: random pivot, three-way split, recurse into the smaller block.
void quickSort3(vector<long long>& a, int lo, int hi) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
