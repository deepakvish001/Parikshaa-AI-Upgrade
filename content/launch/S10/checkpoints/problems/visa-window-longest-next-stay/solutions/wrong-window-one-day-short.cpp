#include <bits/stdc++.h>
using namespace std;

// Past visit i covers days first[i]..last[i]. Return one answer for every day in starts.
vector<int> longestStays(const vector<int>& first, const vector<int>& last, int w, int l, const vector<int>& starts) {
    int n = first.size();
    vector<int> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + last[i] - first[i] + 1;
    int total = pre[n];
    vector<int> answers;
    for (int s : starts) {
        int lo = 0, hi = l;
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;
            int edge = s - w + mid + 1;
            int i = lower_bound(first.begin(), first.end(), edge) - first.begin();
            int before = i ? pre[i - 1] + min(last[i - 1], edge - 1) - first[i - 1] + 1 : 0;
            if (total - before + mid <= l) {  // viz: try
                lo = mid;
            } else {
                hi = mid - 1;
            }
        }
        answers.push_back(lo);  // viz: got
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, w, l;
    cin >> n >> q >> w >> l;
    vector<int> first(n), last(n), starts(q);
    for (int i = 0; i < n; i++) cin >> first[i] >> last[i];
    for (int i = 0; i < q; i++) cin >> starts[i];
    vector<int> answers = longestStays(first, last, w, l, starts);
    for (int i = 0; i < q; i++) cout << answers[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
