// Wrong: reads n as a double, which keeps only about 16 digits, so long tokens change
// before any digit is moved.
#include <bits/stdc++.h>
using namespace std;
int main() {
    int t;
    cin >> t;
    while (t--) {
        double x;
        cin >> x;
        string s = to_string((long long)x);
        if (next_permutation(s.begin(), s.end())) cout << s << "\n";
        else cout << -1 << "\n";
    }
}
