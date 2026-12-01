#include <bits/stdc++.h>
using namespace std;

const long long NONE = LLONG_MIN / 4;  // "this choice does not exist"

// Pick exactly k days, no two next to each other, with the largest total.
// Regret greedy: take the best day i. Its two neighbours become impossible, so join
// i with them into one day worth left + right - val[i]. Taking that joined day later
// means "undo i, take both neighbours instead": one more day, and the right total.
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
        while (!alive[heap.top().second] || heap.top().first != val[heap.top().second]) {
            heap.pop();  // an old entry: that day was joined or removed
        }
        int i = heap.top().second;
        heap.pop();
        total += val[i];  // viz: take
        int l = left[i], r = right[i];
        long long lv = l >= 0 ? val[l] : NONE;
        long long rv = r < n ? val[r] : NONE;
        long long newval = (lv > NONE && rv > NONE) ? lv + rv - val[i] : NONE;  // viz: merge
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
