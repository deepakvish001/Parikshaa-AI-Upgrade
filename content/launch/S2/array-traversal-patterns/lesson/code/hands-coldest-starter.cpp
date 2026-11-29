#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    int best = 0;
    // TODO: move best to the index of the coldest day (first one on a tie).
    cout << best << '\n';   // TODO: print the 1-based day number
    return 0;
}
