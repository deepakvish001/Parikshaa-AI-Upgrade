#include <bits/stdc++.h>
using namespace std;

// Worked example 1: the 4 highest scores with a min-heap of size 4.
// The top of the min-heap is the smallest score we keep: the next to throw away.
string kept(priority_queue<int, vector<int>, greater<int>> pq) {  // a copy
    string s;
    while (!pq.empty()) { s += (s.empty() ? "" : " ") + to_string(pq.top()); pq.pop(); }
    return s;
}

int main() {
    vector<int> scores = {48, 112, 7, 95, 63, 130, 88, 21, 101, 59, 77, 140, 34, 99, 120};
    int k = 4;
    priority_queue<int, vector<int>, greater<int>> pq;  // min-heap
    for (int s : scores) {
        string what;
        if ((int)pq.size() < k) { pq.push(s); what = "push"; }
        else if (s > pq.top()) { what = "drop " + to_string(pq.top()) + ", push"; pq.pop(); pq.push(s); }
        else what = "skip";
        cout << "read " << s << ": " << what << "; kept " << kept(pq) << "\n";
    }
    vector<int> top;
    while (!pq.empty()) { top.push_back(pq.top()); pq.pop(); }
    reverse(top.begin(), top.end());
    cout << "top " << k << ":";
    for (int x : top) cout << " " << x;
    cout << "\n";

    // The same idea on 1000000 values, checked against a full sort.
    int n = 1000000, K = 10;
    vector<long long> a(n);
    long long x = 2026;
    for (int i = 0; i < n; i++) { x = (x * 1103515245 + 12345) % 2147483648LL; a[i] = x % 1000000000; }
    priority_queue<long long, vector<long long>, greater<long long>> h;
    int replaced = 0;
    for (long long v : a) {
        if ((int)h.size() < K) h.push(v);
        else if (v > h.top()) { h.pop(); h.push(v); replaced++; }
    }
    vector<long long> byHeap;
    while (!h.empty()) { byHeap.push_back(h.top()); h.pop(); }
    reverse(byHeap.begin(), byHeap.end());
    sort(a.begin(), a.end(), greater<long long>());
    bool same = equal(byHeap.begin(), byHeap.end(), a.begin());
    cout << "top " << K << " of " << n << " by heap:";
    for (long long v : byHeap) cout << " " << v;
    cout << "\n";
    cout << "replacements: " << replaced << ", same as full sort: " << (same ? "yes" : "no") << "\n";
}
