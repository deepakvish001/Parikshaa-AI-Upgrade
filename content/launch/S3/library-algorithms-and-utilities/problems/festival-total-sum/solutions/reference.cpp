#include <bits/stdc++.h>
using namespace std;

// Each amount fits in int (at most 2 * 10^9), but the total can reach 2 * 10^14.
// accumulate adds in the type of its 3rd argument: 0LL makes it long long. With a plain 0
// the sum is an int and overflows. max_element returns an iterator to the FIRST largest value.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        a[i] = v;                                                              // viz: read
    }
    long long total = accumulate(a.begin(), a.end(), 0LL);                     // viz: total
    auto it = max_element(a.begin(), a.end());
    int best = *it;
    int pos = int(it - a.begin()) + 1;                                         // viz: best
    string out = to_string(total) + '\n' + to_string(best) + ' ' + to_string(pos) + '\n';
    cout << out;
    return 0;
}
