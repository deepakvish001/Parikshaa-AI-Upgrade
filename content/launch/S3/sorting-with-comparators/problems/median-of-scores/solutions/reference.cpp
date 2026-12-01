#include <bits/stdc++.h>
using namespace std;

// The lambda x < y is the usual ascending order (the same as sort's default). It is strict:
// x < x is false. After the sort, a[n / 2] has n / 2 scores on each side: the median.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a;
    a.reserve(n);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        a.push_back(x);                                                        // viz: read
    }
    sort(a.begin(), a.end(), [](int x, int y) { return x < y; });             // viz: sorted
    int mid = n / 2;
    string out = to_string(a[mid]) + '\n';                                     // viz: answer
    cout << out;
    return 0;
}
