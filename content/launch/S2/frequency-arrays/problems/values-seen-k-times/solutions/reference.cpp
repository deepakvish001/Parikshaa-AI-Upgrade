#include <bits/stdc++.h>
using namespace std;

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
vector<int> valuesSeenK(const vector<int>& a, int k) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) {
        cnt[x]++;  // viz: count
    }
    // Walk the boxes from small to large, so the answer comes out in increasing order.
    vector<int> found;
    for (int v = 0; v <= top; v++) {
        if (cnt[v] == k) {
            found.push_back(v);  // viz: hit
        }
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> found = valuesSeenK(a, k);
    if (found.empty()) {
        cout << "NONE\n";
    } else {
        for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
        cout << '\n';
    }
    return 0;
}
