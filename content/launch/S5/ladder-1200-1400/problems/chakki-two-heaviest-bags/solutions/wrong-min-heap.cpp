#include <bits/stdc++.h>
using namespace std;

// Wrong: uses greater<> and so builds a MIN-heap. Every round it takes the two
// LIGHTEST bags instead of the two heaviest.
int main() {
    int n;
    cin >> n;
    priority_queue<long long, vector<long long>, greater<long long>> heap;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        heap.push(x);
    }
    int rounds = 0;
    while (heap.size() >= 2) {
        long long a = heap.top();
        heap.pop();
        long long b = heap.top();
        heap.pop();
        rounds++;
        if (a != b) heap.push(max(a, b) - min(a, b));
    }
    cout << rounds << ' ' << (heap.empty() ? 0 : heap.top()) << '\n';
    return 0;
}
