#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string out;
    while (q--) {
        string kind;
        unsigned long long val;
        cin >> kind >> val;
        unsigned long long ans = 0;
        // TODO: kind "pos" -> the code at seat val; kind "find" -> the seat of code val
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
