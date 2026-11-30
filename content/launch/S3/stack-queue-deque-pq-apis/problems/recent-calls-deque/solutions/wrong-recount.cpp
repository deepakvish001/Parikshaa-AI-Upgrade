#include <bits/stdc++.h>
using namespace std;

// Bug (speed): keeps every call in a vector and, for each new call, walks back over the
// history until it meets a call that is too old. When the window W covers the whole log,
// call i walks over all i earlier calls: about n^2 / 2 = 7.2 * 10^9 steps for n = 1.2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long w;
    cin >> n >> w;
    vector<long long> calls(n);
    string out;
    for (int i = 0; i < n; i++) {
        cin >> calls[i];
        long long low = calls[i] - w + 1;
        int j = i;
        while (j >= 0 && calls[j] >= low) j--;
        out += to_string(i - j) + '\n';
    }
    cout << out;
    return 0;
}
