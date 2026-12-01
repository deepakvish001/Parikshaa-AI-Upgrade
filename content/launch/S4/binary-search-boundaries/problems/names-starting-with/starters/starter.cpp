#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);   // the diary names in dictionary order
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string p;
        cin >> p;
        int cnt = 0;   // TODO: how many names start with p
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
