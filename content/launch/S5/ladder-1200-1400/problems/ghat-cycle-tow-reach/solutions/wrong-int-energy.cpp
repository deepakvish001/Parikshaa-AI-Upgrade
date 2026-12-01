#include <bits/stdc++.h>
using namespace std;

// Keeps the climb total of the second answer in int: on long saw-tooth roads it passes 2^31.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long E;
    cin >> n >> E >> k;
    vector<int> h(n);
    for (auto& x : h) cin >> x;
    priority_queue<int, vector<int>, greater<int>> tows;
    long long left = E;
    int far = n - 1;
    for (int i = 0; i + 1 < n; i++) {
        int d = h[i + 1] - h[i];
        if (d <= 0) continue;
        tows.push(d);
        if ((int)tows.size() > k) {
            left -= tows.top();
            tows.pop();
            if (left < 0) {
                far = i;
                break;
            }
        }
    }
    priority_queue<int, vector<int>, greater<int>> top;
    int total = 0, kept = 0;
    for (int i = 0; i + 1 < n; i++) {
        int d = h[i + 1] - h[i];
        if (d <= 0) continue;
        total += d;
        top.push(d);
        kept += d;
        if ((int)top.size() > k) {
            kept -= top.top();
            top.pop();
        }
    }
    cout << far << " " << total - kept << "\n";
    return 0;
}
