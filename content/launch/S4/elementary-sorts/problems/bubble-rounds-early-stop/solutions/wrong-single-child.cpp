#include <bits/stdc++.h>
using namespace std;

// Bug: a do-while always runs at least 1 pass, so a line of 1 child prints 1, although with no pair to look at
// no pass is made and the answer is 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    int passes = 0;
    bool swapped;
    do {
        passes++;
        swapped = false;
        for (int j = 0; j + 1 < n; j++) {
            if (h[j] > h[j + 1]) {
                swap(h[j], h[j + 1]);
                swapped = true;
            }
        }
    } while (swapped);
    cout << passes << '\n';
    return 0;
}
