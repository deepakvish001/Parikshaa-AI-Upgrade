#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        long long total = 0;   // TODO: the total number of 1 bits in the page numbers 1..n
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
