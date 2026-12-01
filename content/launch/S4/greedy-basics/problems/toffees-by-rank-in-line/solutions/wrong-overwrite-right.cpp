#include <bits/stdc++.h>
using namespace std;

// Bug: the second pass OVERWRITES the count with right[i + 1] + 1 instead of taking the
// larger of the 2 needs. On 1 2 3 1 the third child had 3 from the left pass and is
// lowered to 2, which ties with the second child.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> m(n);
    for (auto& x : m) cin >> x;
    vector<int> c(n, 1);
    for (int i = 1; i < n; i++)
        if (m[i] > m[i - 1]) c[i] = c[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--)
        if (m[i] > m[i + 1]) c[i] = c[i + 1] + 1;
    long long total = 0;
    for (int x : c) total += x;
    cout << total << "\n";
    return 0;
}
