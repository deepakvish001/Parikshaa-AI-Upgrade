#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    int best = 0;
    for (int i = 1; i < n; i++)
        if (t[i] < t[best]) best = i;
    cout << best + 1 << '\n';
    return 0;
}
