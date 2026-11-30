#include <bits/stdc++.h>
using namespace std;

// i is where the current run starts; j walks to the first letter that is different.
string compress(const string& s) {
    int n = s.size();
    string r = "";
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        r += s[i] + to_string(j - i);  // viz: run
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
        string answer = compress(s);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
