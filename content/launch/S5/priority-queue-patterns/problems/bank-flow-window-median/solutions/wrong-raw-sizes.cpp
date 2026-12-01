#include <bits/stdc++.h>
using namespace std;

// WRONG: balances the heaps by their raw sizes, which still count values that have left the window
// (lazy deletion), so the two halves drift apart and the top of lo is no longer the median.
// Two heaps hold the window: lo (a max-heap of (value, index)) keeps the smaller half and hi (a min-heap)
// the larger half. Pairs (value, index) are all different, so the order is total. A value that leaves the
// window is NOT removed at once (lazy deletion): we only lower the count of live values on its side, and
// throw it away when it reaches a top. loSize == hiSize or hiSize + 1, so the top of lo is the lower median.
vector<long long> windowMedians(const vector<long long>& a, int k) {
    typedef pair<long long, int> P;
    priority_queue<P> lo;
    priority_queue<P, vector<P>, greater<P>> hi;
    int loSize = 0, hiSize = 0, start = 0;
    vector<long long> out;
    for (int i = 0; i < (int)a.size(); i++) {
        long long x = a[i];
        while (!lo.empty() && lo.top().second < start) lo.pop();
        if (loSize > 0 && P(x, i) < lo.top()) {
            lo.push({x, i});
            loSize++;
        } else {
            hi.push({x, i});
            hiSize++;
        }
        if (i >= k) {
            int j = i - k;  // this day leaves the window
            while (!lo.empty() && lo.top().second < start) lo.pop();
            if (loSize > 0 && P(a[j], j) <= lo.top()) loSize--;
            else hiSize--;
            start = j + 1;
        }
        while ((int)lo.size() > (int)hi.size() + 1) {  // WRONG: raw sizes still count dead values
            while (lo.top().second < start) lo.pop();
            hi.push(lo.top());
            lo.pop();
            loSize--;
            hiSize++;
        }
        while ((int)lo.size() < (int)hi.size()) {
            while (hi.top().second < start) hi.pop();
            lo.push(hi.top());
            hi.pop();
            hiSize--;
            loSize++;
        }
        if (i >= k - 1) {
            while (lo.top().second < start) lo.pop();
            long long med = lo.top().first;
            out.push_back(med);
        }
    }
    return out;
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
        vector<long long> m = windowMedians(a, k);
        for (size_t q = 0; q < m.size(); q++) {
            if (q) out += ' ';
            out += to_string(m[q]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
