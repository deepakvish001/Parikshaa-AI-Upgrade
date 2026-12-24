#include <bits/stdc++.h>
using namespace std;

// The largest total of bricks with strictly rising heat.
long long mostBricks(int n, const vector<int>& h, const vector<int>& b) {
    vector<long long> best(b.begin(), b.end());
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if (h[j] <= h[i] && best[j] + b[i] > best[i])
                best[i] = best[j] + b[i];  // viz: add
    return *max_element(best.begin(), best.end());
}

int main() {
    int n;
    cin >> n;
    vector<int> h(n), b(n);
    for (int& x : h) cin >> x;
    for (int& x : b) cin >> x;
    cout << mostBricks(n, h, b) << '\n';
    return 0;
}
