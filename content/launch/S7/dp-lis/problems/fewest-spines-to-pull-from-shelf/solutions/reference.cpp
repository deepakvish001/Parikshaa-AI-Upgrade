#include <bits/stdc++.h>
using namespace std;

// The smallest number of books to pull off.
int booksToPull(int n, const vector<int>& t) {
    vector<int> keep(n, 1);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if (t[j] <= t[i] && keep[j] + 1 > keep[i])
                keep[i] = keep[j] + 1;  // viz: grow
    return n - *max_element(keep.begin(), keep.end());
}

int main() {
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << booksToPull(n, t) << '\n';
    return 0;
}
