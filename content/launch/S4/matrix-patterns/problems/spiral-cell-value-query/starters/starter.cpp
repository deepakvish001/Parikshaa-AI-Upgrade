#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m;
    int q;
    cin >> n >> m >> q;
    string out;
    while (q--) {
        long long r, c;
        cin >> r >> c;
        long long ans = 0;   // TODO: the number written on the tent in row r, column c
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
