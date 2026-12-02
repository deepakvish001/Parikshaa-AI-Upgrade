#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        // All odd: give 1 student to each of the first k - 1 coaches; the last coach gets the rest.
        long long left_odd = n - (k - 1);  // viz: odd
        if (left_odd >= 1 && left_odd % 2 == 1) {
            cout << "YES\n";
            for (int i = 0; i < k - 1; i++) cout << 1 << " ";
            cout << left_odd << "\n";
            continue;
        }
        // All even: give 2 students to each of the first k - 1 coaches; the last coach gets the rest.
        long long left_even = n - 2 * (k - 1);  // viz: even
        if (left_even >= 2 && left_even % 2 == 0) {
            cout << "YES\n";
            for (int i = 0; i < k - 1; i++) cout << 2 << " ";
            cout << left_even << "\n";
        } else {
            cout << "NO\n";  // viz: no
        }
    }
    return 0;
}
