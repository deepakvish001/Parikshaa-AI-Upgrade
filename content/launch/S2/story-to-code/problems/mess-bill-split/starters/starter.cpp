#include <bits/stdc++.h>
using namespace std;

// Return the answer lines, for example {"4 friends pay 167", "2 friends pay 166"}.
// When the bill splits exactly, return only one line.
vector<string> splitBill(long long T, long long n) {
    vector<string> lines;
    // TODO: your code here
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long T, n;
    cin >> T >> n;
    vector<string> lines = splitBill(T, n);
    string out;
    for (const string& line : lines) out += line + '\n';
    cout << out;
    return 0;
}
