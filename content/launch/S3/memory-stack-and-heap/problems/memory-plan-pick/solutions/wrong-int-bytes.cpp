#include <bits/stdc++.h>
using namespace std;

// Bug: the byte counts are stored in int. 4n reaches 4 * 10^10 and n itself reaches 10^10,
// so the values are cut to 32 bits and can look tiny.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        int m;
        cin >> n >> m;
        int limit = m * 1048576;
        int intBytes = 4 * n;
        int byteBytes = n;
        int bitBytes = (n + 7) / 8;
        if (intBytes <= limit) cout << "INT\n";
        else if (byteBytes <= limit) cout << "BYTE\n";
        else if (bitBytes <= limit) cout << "BIT\n";
        else cout << "NONE\n";
    }
    return 0;
}
