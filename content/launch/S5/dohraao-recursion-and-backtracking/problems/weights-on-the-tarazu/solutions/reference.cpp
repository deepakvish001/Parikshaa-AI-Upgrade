#include <bits/stdc++.h>
using namespace std;

// s is (right pan) - (dal pan) for the weights before i in this half.
void collectSums(const vector<long long>& w, int i, int end, long long s, vector<long long>& out) {
    if (i == end) {
        out.push_back(s);  // viz: leaf
        return;
    }
    collectSums(w, i + 1, end, s + w[i], out);  // weight i on the right pan
    collectSums(w, i + 1, end, s - w[i], out);  // weight i on the dal pan
    collectSums(w, i + 1, end, s, out);         // weight i stays in the box
}

long long countWays(const vector<long long>& w, long long x) {
    int n = w.size();
    int mid = n / 2;
    vector<long long> left, right;
    collectSums(w, 0, mid, 0, left);
    collectSums(w, mid, n, 0, right);
    sort(left.begin(), left.end());
    sort(right.begin(), right.end());
    // The scale balances when (left half part) + (right half part) = x.
    long long total = 0;
    for (long long s : left) {
        long long need = x - s;
        auto range = equal_range(right.begin(), right.end(), need);
        long long found = range.second - range.first;
        total += found;  // viz: match
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> w(n);
    for (auto& v : w) cin >> v;
    cout << countWays(w, x) << '\n';
    return 0;
}
