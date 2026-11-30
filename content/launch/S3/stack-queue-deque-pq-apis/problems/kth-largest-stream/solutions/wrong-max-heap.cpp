#include <bits/stdc++.h>
using namespace std;

// Bug: the right plan (a heap of size k) with the default priority_queue<int>, which is a
// MAX-heap. When the heap grows past k it pops the LARGEST score, so it keeps the k smallest
// and top() is the k-th smallest. With k = 1 it prints the lowest score so far.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    priority_queue<int> heap;
    string out;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        heap.push(x);
        if ((int)heap.size() > k) heap.pop();
        out += ((int)heap.size() < k ? string("-1") : to_string(heap.top())) + '\n';
    }
    cout << out;
    return 0;
}
