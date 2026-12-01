#include <bits/stdc++.h>
using namespace std;

// Wrong: after cin >> fulls[k - 1] the end of that line is still waiting, so getline reads an
// empty string instead of the message, and the program prints an empty line.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<string> shorts(k), fulls(k);
    for (int i = 0; i < k; i++) cin >> shorts[i] >> fulls[i];
    string message;
    getline(cin, message);
    stringstream ss(message);
    string w, out;
    bool first = true;
    while (ss >> w) {
        string piece = w;
        for (int i = 0; i < k; i++)
            if (w == shorts[i]) piece = fulls[i];
        if (!first) out += ' ';
        out += piece;
        first = false;
    }
    cout << out << '\n';
    return 0;
}
