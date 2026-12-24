#include <bits/stdc++.h>
using namespace std;

int longestGrowth(int n, int d, const vector<int>& h) {
    vector<int> len(n, 1);
    int best = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            int rise = h[i] - h[j];
            if (rise > 0 && rise <= d && len[j] + 1 > len[i]) len[i] = len[j] + 1;
        }
        if (len[i] > best) best = len[i];  // viz: day
    }
    return best;
}

int main() {
    int n, d;
    cin >> n >> d;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << longestGrowth(n, d, h) << '\n';
    return 0;
}
