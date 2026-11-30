#include <bits/stdc++.h>
using namespace std;

// M * 2^20 reaches 4096 * 2^20 = 2^32, which is above every 32-bit type: use long long.
const long long MB = 1024LL * 1024;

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
        long long m;
        string type;
        cin >> m >> type;
        int size = sizeOf(type);                 // viz: read
        long long total = m * MB;                // viz: bytes
        long long count = total / size;          // viz: count
        out += to_string(count) + "\n";
    }
    cout << out;
    return 0;
}
