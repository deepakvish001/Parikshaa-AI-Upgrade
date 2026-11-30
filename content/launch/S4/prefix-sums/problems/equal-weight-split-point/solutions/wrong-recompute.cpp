#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every plot it adds up both sides again from scratch. When no plot
// is fair, that is n * n = 4.9 * 10^9 additions for n = 7 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    int answer = -1;
    for (int i = 1; i <= n && answer == -1; i++) {
        long long left = 0, right = 0;
        for (int j = 1; j <= n; j++) {
            if (j < i) left += a[j];
            else if (j > i) right += a[j];
        }
        if (left == right) answer = i;
    }
    cout << answer << '\n';
    return 0;
}
