#include <bits/stdc++.h>
using namespace std;

// Mistake: the merge loop runs only while BOTH lists have values left ("&&" instead of "||"),
// so whatever is left in the longer list after the other one ends is never counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    int i = 0, j = 0;
    long long count = 0, last = 0;
    while (i < n && j < m) {
        long long x;
        if (a[i] <= b[j]) x = a[i++];
        else x = b[j++];
        if (count > 0 && x == last) continue;
        count++;
        last = x;
    }
    cout << count << "\n";
    return 0;
}
