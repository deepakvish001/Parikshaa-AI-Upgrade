#include <bits/stdc++.h>
using namespace std;

// h[i] is the number of coats panel i needs. Return the fewest strokes.
long long minStrokes(int n, const vector<int>& h) {
    int rises = 0;
    long long top = 0;
    for (int i = 0; i < n; i++) {
        rises += std::max(0, h[i] - h[(i + n - 1) % n]);
        top = std::max(top, (long long)h[i]);  // viz: panel
    }
    return std::max((long long)rises, top);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    cout << minStrokes(n, h) << '\n';
    return 0;
}
