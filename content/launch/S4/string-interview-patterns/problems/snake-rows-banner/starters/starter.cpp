#include <bits/stdc++.h>
using namespace std;

string snake(long long k, const string& s) {
    // TODO: write s in a snake over k rows (down, then up, then down ...), then read the rows
    // from top to bottom and return what you read.
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        long long k;
        string s;
        cin >> k >> s;
        res += snake(k, s);
        res += '\n';
    }
    cout << res;
    return 0;
}
