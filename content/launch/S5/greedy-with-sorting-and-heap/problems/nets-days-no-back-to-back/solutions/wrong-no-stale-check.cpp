#include <bits/stdc++.h>
using namespace std;

const long long NONE = LLONG_MIN / 4;  // "this choice does not exist"

// Wrong: the regret greedy, but it never checks whether a heap entry is still alive.
// A neighbour that was swallowed by a joined day stays in the heap and is taken again.
long long bestPoints(const vector<long long>& a, int k) {
    int n = a.size();
    vector<long long> val(a);
    vector<int> left(n), right(n);
    vector<bool> alive(n, true);
    for (int i = 0; i < n; i++) {
        left[i] = i - 1;
        right[i] = i + 1;
    }
    priority_queue<pair<long long, int>> heap;  // (value, day), largest first
    for (int i = 0; i < n; i++) heap.push({a[i], i});
    long long total = 0;
    for (int step = 0; step < k; step++) {
        int i = heap.top().second;
        heap.pop();
        total += val[i];
        int l = left[i], r = right[i];
        long long lv = l >= 0 ? val[l] : NONE;
        long long rv = r < n ? val[r] : NONE;
        long long newval = (lv > NONE && rv > NONE) ? lv + rv - val[i] : NONE;
        val[i] = newval;
        if (l >= 0) {  // remove the left neighbour from the list
            alive[l] = false;
            left[i] = left[l];
            if (left[i] >= 0) right[left[i]] = i;
        }
        if (r < n) {  // remove the right neighbour from the list
            alive[r] = false;
            right[i] = right[r];
            if (right[i] < n) left[right[i]] = i;
        }
        if (newval > NONE) {
            heap.push({newval, i});
        } else {
            alive[i] = false;  // at the edge: undoing i cannot add a day, so drop it
            if (left[i] >= 0) right[left[i]] = right[i];
            if (right[i] < n) left[right[i]] = left[i];
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        out += to_string(bestPoints(a, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
