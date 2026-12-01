#include <bits/stdc++.h>
using namespace std;

// Bug (speed): right answers, but for every ticket it walks back over all the earlier ones.
// With 2 * 10^5 different tickets that is about 2 * 10^10 comparisons: far past 1 second.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    for (int j = 0; j < n; j++)
        for (int i = 0; i < j; i++)
            if (a[i] == a[j]) {
                cout << a[j] << '\n';
                return 0;
            }
    cout << "NONE\n";
    return 0;
}
