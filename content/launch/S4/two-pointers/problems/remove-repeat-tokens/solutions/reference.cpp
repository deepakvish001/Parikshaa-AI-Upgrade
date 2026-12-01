#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    // slow is the index of the last number kept; a[0..slow] is the clean list so far.
    // fast reads every number once. a[0] is always kept, so slow starts at 0.
    int slow = 0;
    for (int fast = 1; fast < n; fast++) {
        if (a[fast] != a[slow]) {  // viz: check
            // A new number: it goes right after the last kept one.
            slow++;
            a[slow] = a[fast];  // viz: keep
        }
    }
    int k = slow + 1;
    string out = to_string(k) + "\n";
    for (int i = 0; i < k; i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
