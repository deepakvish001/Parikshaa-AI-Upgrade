#include <bits/stdc++.h>
using namespace std;

// For each camp, the longest climb that ends there.
vector<int> climbLengths(int n, const vector<int>& h) {
    vector<int> best(n, 1);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if (h[j] <= h[i] && best[j] + 1 > best[i])
                best[i] = best[j] + 1;  // viz: grow
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    for (int v : climbLengths(n, h)) cout << v << ' ';
    cout << '\n';
    return 0;
}
