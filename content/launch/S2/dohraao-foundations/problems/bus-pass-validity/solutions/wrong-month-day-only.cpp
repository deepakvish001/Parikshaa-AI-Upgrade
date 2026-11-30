#include <bits/stdc++.h>
using namespace std;

// Wrong: treats every month as 30 days and never looks at the year,
// so 31-day months, February and a pass from last year all give the wrong gap.
int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        int d1 = stoi(a.substr(0, 2)), m1 = stoi(a.substr(3, 2));
        int d2 = stoi(b.substr(0, 2)), m2 = stoi(b.substr(3, 2));
        int gap = (m2 - m1) * 30 + (d2 - d1);
        cout << (gap <= 30 ? "VALID" : "EXPIRED") << '\n';
    }
    return 0;
}
