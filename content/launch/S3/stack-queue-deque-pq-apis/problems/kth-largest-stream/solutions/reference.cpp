#include <bits/stdc++.h>
using namespace std;

// C++ priority_queue is a MAX-heap by default. greater<int> turns it into a MIN-heap, so
// top() is the smallest of the k largest scores so far: the k-th largest. pop() returns void.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    priority_queue<int, vector<int>, greater<int>> heap;
    string out;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if ((int)heap.size() < k) {
            heap.push(x);                                                      // viz: grow
        } else if (x > heap.top()) {
            heap.pop();
            heap.push(x);                                                      // viz: swap
        }
        if ((int)heap.size() < k) {
            out += "-1\n";                                                     // viz: wait
        } else {
            out += to_string(heap.top()) + '\n';                               // viz: answer
        }
    }
    cout << out;
    return 0;
}
