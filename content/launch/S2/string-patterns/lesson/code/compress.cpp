#include <bits/stdc++.h>
using namespace std;

// "aaabcc" -> "a3b1c2": each run of one letter becomes the letter and its length.
string compress(const string& s) {
    string out = "";
    int n = s.size();
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;       // j stops at the first different letter
        out += s[i];
        out += to_string(j - i);                // the run is s[i..j-1], length j - i
        i = j;                                  // the next run starts where this one ended
    }
    return out;
}

int main() {
    string s;
    cin >> s;
    cout << compress(s) << '\n';
    return 0;
}
