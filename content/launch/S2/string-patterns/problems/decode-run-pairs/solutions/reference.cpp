#include <bits/stdc++.h>
using namespace std;

// Walk the pairs without ever writing the long word. For each pair read the letter and
// its number (j moves over the digits: num = num * 10 + digit). If k <= num, the k-th letter
// is inside this pair. Otherwise these num letters come before it: k -= num, next pair.
// Numbers go up to 10^9 and k up to 10^14, so k and num are long long.
char kthChar(const string& s, long long k) {
    int n = (int)s.size();
    int i = 0;
    while (i < n) {
        char ch = s[i];
        int j = i + 1;
        long long num = 0;
        while (j < n && s[j] >= '0' && s[j] <= '9') {
            num = num * 10 + (s[j] - '0');
            j++;
        }
        if (k <= num) {  // viz: pair
            return ch;
        }
        k -= num;
        i = j;
    }
    return '?';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        long long k;
        cin >> s >> k;
        char answer = kthChar(s, k);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
