#include <bits/stdc++.h>
using namespace std;

// Bug: pops as soon as the window holds k readings (>= instead of >). The window then keeps
// only k - 1 readings, and for k = 1 every line is 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    deque<int> window;
    long long total = 0;
    string out;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        window.push_back(x);
        total += x;
        if ((int)window.size() >= k) {
            total -= window.front();
            window.pop_front();
        }
        out += to_string(total) + '\n';
    }
    cout << out;
    return 0;
}
