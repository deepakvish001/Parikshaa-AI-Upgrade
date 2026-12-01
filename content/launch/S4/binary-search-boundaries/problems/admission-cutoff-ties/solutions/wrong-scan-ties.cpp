#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: from rank k it walks up and down while the score stays the same.
// When most students share 1 score, every query walks almost the whole list: about
// 1.3 * 10^10 steps for 2 * 10^5 students and 6.5 * 10^4 queries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        int k;
        cin >> k;
        int cut = a[k - 1];
        int first = k - 1, last = k - 1;
        while (first > 0 && a[first - 1] == cut) first--;
        while (last < n - 1 && a[last + 1] == cut) last++;
        out += to_string(cut) + " " + to_string(last - first + 1) + "\n";
    }
    cout << out;
    return 0;
}
