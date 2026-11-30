#include <bits/stdc++.h>
using namespace std;

// Wrong: first starts at a[0], but second starts at 0. When every score is below 0,
// nothing is ever bigger than 0, so it prints 0. It also prints 0 instead of NONE
// when all scores are equal, because second never goes back to "nothing".
long long secondHighest(const vector<long long>& a) {
    long long first = a[0];
    long long second = 0;
    for (int i = 1; i < (int)a.size(); i++) {
        long long x = a[i];
        if (x > first) {
            second = first;
            first = x;
        } else if (x < first && x > second) {
            second = x;
        }
    }
    return second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        long long answer = secondHighest(a);
        if (answer == LLONG_MIN) cout << "NONE\n";
        else cout << answer << '\n';
    }
    return 0;
}
