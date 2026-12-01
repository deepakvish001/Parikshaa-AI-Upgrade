#include <bits/stdc++.h>
using namespace std;

// The 1000th largest of 200000 values, three ways. All three must agree.
int main() {
    int n = 200000, k = 1000;
    vector<int> a(n);
    long long x = 31;
    for (int& v : a) { x = (x * 1103515245 + 12345) % 2147483648LL; v = x % 1000000007; }

    // 1. Sort everything: O(n log n), and you get the whole order.
    vector<int> s = a;
    sort(s.begin(), s.end(), greater<int>());
    int bySort = s[k - 1];

    // 2. Min-heap of size k: O(n log k), O(k) memory, works on a stream.
    priority_queue<int, vector<int>, greater<int>> h;
    for (int v : a) {
        if ((int)h.size() < k) h.push(v);
        else if (v > h.top()) { h.pop(); h.push(v); }
    }
    int byHeap = h.top();

    // 3. Quickselect: O(n) on average. nth_element moves the right value to place k - 1.
    vector<int> q = a;
    nth_element(q.begin(), q.begin() + (k - 1), q.end(), greater<int>());
    int bySelect = q[k - 1];

    cout << "sort: " << bySort << "\n";
    cout << "heap: " << byHeap << "\n";
    cout << "quickselect: " << bySelect << "\n";
    cout << "all agree: " << (bySort == byHeap && byHeap == bySelect ? "yes" : "no") << "\n";
}
