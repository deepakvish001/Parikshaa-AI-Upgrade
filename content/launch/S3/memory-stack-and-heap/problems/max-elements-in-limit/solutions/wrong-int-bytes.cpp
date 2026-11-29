#include <bits/stdc++.h>
using namespace std;

// Bug: the byte budget is an int. From M = 2048 on, M * 1024 * 1024 is at least 2^31 and wraps.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int m;
        string type;
        cin >> m >> type;
        int size = type == "char" ? 1 : type == "int" ? 4 : 8;
        int total = m * 1024 * 1024;
        cout << total / size << "\n";
    }
    return 0;
}
