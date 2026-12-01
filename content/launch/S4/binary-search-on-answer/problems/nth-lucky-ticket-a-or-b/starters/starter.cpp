#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n, a, b;
        cin >> n >> a >> b;
        long long ans = 0;
        // TODO: the n-th positive integer divisible by a or by b
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
