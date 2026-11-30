#include <bits/stdc++.h>
using namespace std;

// Bug: 1 << k is an int shift. It is fine up to k = 30 and wrong from k = 31 on.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int k;
        cin >> k;
        long long count = 1 << k;
        cout << count << "\n";
    }
    return 0;
}
