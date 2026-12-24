#include <bits/stdc++.h>
using namespace std;

int fewestStrikes(const string& a, const string& b) {
    int have[26] = {0}, common = 0;
    for (char c : a) have[c - 'a']++;
    for (char c : b)
        if (have[c - 'a'] > 0) have[c - 'a']--, common++;
    return (int)(a.size() + b.size()) - 2 * common;
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << fewestStrikes(a, b) << '\n';
    return 0;
}
