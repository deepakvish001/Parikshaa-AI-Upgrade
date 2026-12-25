#include <bits/stdc++.h>
using namespace std;

// first is line 1. Return line n.
string lineAt(const string& first, int n) {
    string line = first;
    for (int step = 1; step < n; step++) {
        string out;
        size_t i = 0;
        while (i < line.size()) {
            size_t j = i;
            while (j < line.size() && line[j] == line[i]) j++;
            out += char('0' + (j - i) % 10);
            out += line[i];  // viz: block
            i = j;
        }
        line = out;
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string first;
    cin >> n >> first;
    cout << lineAt(first, n) << '\n';
    return 0;
}
