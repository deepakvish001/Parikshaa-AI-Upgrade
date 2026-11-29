#include <bits/stdc++.h>
using namespace std;

// 256 MB with 1 MB = 2^20 bytes. The largest grid needs 10^6 * 10^6 * 8 = 8 * 10^12 bytes: long long.
const long long LIMIT = 256LL * 1024 * 1024;

int sizeOf(const string& type) {
    if (type == "char") return 1;
    if (type == "int") return 4;
    return 8;   // long and double
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int q = 0; q < t; q++) {
        long long r, c;
        string type;
        cin >> r >> c >> type;
        int size = sizeOf(type);                                  // viz: read
        long long need = r * c * size;                            // viz: need
        string verdict = need <= LIMIT ? "FITS" : "TOO-BIG";      // viz: verdict
        out += to_string(need) + " " + verdict + "\n";
    }
    cout << out;
    return 0;
}
