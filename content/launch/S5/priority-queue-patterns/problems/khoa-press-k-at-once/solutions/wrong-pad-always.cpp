#include <bits/stdc++.h>
using namespace std;

// Wrong: pads with k - 1 - (n - 1) % (k - 1) empty lumps even when the remainder is 0.
// Then it adds k - 1 empty lumps that are not needed: the first press holds them and the
// lightest real lump, which costs that lump's weight for nothing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    priority_queue<long long, vector<long long>, greater<long long>> heap;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        heap.push(x);
    }
    int pad = k - 1 - (n - 1) % (k - 1);
    for (int p = 0; p < pad; p++) heap.push(0);
    long long total = 0;
    while (heap.size() > 1) {
        long long press = 0;
        for (int t = 0; t < k; t++) {
            press += heap.top();
            heap.pop();
        }
        total += press;
        heap.push(press);
    }
    cout << total << '\n';
    return 0;
}
