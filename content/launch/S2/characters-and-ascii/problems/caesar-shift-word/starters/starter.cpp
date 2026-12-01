#include <bits/stdc++.h>
using namespace std;

// Return the word s with every letter moved k places forward ('z' goes round to 'a').
string shiftWord(const string& s, int k) {
    string res = s;
    // TODO: your code here
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    cout << shiftWord(s, k) << '\n';
    return 0;
}
