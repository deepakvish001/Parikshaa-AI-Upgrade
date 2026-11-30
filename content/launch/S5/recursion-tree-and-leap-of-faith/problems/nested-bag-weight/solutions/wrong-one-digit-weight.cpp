#include <bits/stdc++.h>
using namespace std;

// Wrong: reads the weight as one character, as if it always had one digit. For "(12)" it
// takes 1, then treats the 2 as the closing bracket, and the rest of the bag is read wrongly.
long long parseBag(const string& s, int& pos, int depth) {
    pos++;
    long long weight = s[pos] - '0';
    pos++;
    long long pay = weight * depth;
    while (s[pos] == '(') pay += parseBag(s, pos, depth + 1);
    pos++;
    return pay;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        int pos = 0;
        out += to_string(parseBag(s, pos, 1));
        out += '\n';
    }
    cout << out;
    return 0;
}
