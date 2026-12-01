#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // 0-based: stone i is a[i], the shore stone is n - 1
    for (auto& x : a) cin >> x;
    if (n == 1) {
        cout << 0 << '\n';
        return 0;
    }
    long long jumps = 0;   // jumps made so far
    long long end = 0;     // the farthest stone the current number of jumps can reach
    long long far = 0;     // the farthest stone 1 more jump can reach, from any stone seen so far
    for (int i = 0; i < n - 1; i++) {
        far = max(far, i + a[i]);   // viz: reach
        if (i == end) {
            if (far <= i) {
                cout << -1 << '\n';   // no stone in this layer gets past stone i
                return 0;
            }
            jumps++;
            end = far;   // viz: jump
            if (end >= n - 1) break;
        }
    }
    cout << jumps << '\n';
    return 0;
}
