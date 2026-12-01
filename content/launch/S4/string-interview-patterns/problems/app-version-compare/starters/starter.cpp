#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string a, b;
        cin >> a >> b;
        char verdict = '=';
        // TODO: compare a and b part by part and set verdict to '<', '=' or '>'
        out += verdict;
        out += '\n';
    }
    cout << out;
    return 0;
}
