#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        long long n, k;
        cin >> n >> k;
        if (k > n * (n - 1) / 2) {  // even the reversed line has only n(n-1)/2 pairs
            out += "-1\n";   // viz: none
            continue;
        }
        vector<long long> line;
        long long m = n;     // the values not placed yet are exactly 1..m
        long long rest = k;  // pairs still needed
        while (m > 0 && rest >= m - 1) {
            rest -= m - 1;   // m is bigger than all m - 1 values left
            line.push_back(m);   // viz: big
            m--;
        }
        if (m > 0) {
            // rest < m - 1: the value rest + 1 has exactly rest smaller values after it
            line.push_back(rest + 1);   // viz: pivot
            for (long long v = 1; v <= m; v++)
                if (v != rest + 1) line.push_back(v);
        }
        for (size_t i = 0; i < line.size(); i++) {
            if (i) out += ' ';
            out += to_string(line[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
