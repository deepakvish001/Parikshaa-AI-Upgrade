#include <bits/stdc++.h>
using namespace std;

// Return the smallest g >= 1 that cannot be weighed.
int firstMissing(int n, const vector<int>& w) {
    int total = accumulate(w.begin(), w.end(), 0);
    vector<char> can(total + 2, 0);
    can[0] = 1;
    int top = 0;
    for (int x : w) {
        vector<char> fresh = can;
        for (int d = 0; d <= top; d++) {
            if (can[d]) {
                fresh[d + x] = 1;
                fresh[abs(d - x)] = 1;
            }
        }
        top += x;
        can = fresh;  // viz: weight
    }
    int g = 1;
    while (can[g]) g++;
    return g;
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << firstMissing(n, w) << '\n';
    return 0;
}
