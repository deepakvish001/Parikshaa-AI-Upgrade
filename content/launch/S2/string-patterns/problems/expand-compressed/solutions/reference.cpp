#include <bits/stdc++.h>
using namespace std;

// i is the index of a letter. j walks over the digits after it and builds the number,
// one digit at a time: num = num * 10 + digit. Then the letter is added num times,
// and the next pair starts at j, where the digits ended.
string expandWord(const string& s) {
    string r;
    int n = (int)s.size();
    int i = 0;
    while (i < n) {
        char ch = s[i];
        int j = i + 1;
        int num = 0;
        while (j < n && s[j] >= '0' && s[j] <= '9') {
            num = num * 10 + (s[j] - '0');
            j++;
        }
        r += string(num, ch);  // viz: pair
        i = j;
    }
    return r;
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
        string answer = expandWord(s);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
