#include <bits/stdc++.h>
using namespace std;

// Wrong: treats k as if it started from 0 and tests k < num. When k is exactly the LAST letter
// of a pair (k == num), it skips to the next pair: in x3y4 the 3rd letter comes out as y, not x,
// and the very last letter is not found at all.
char kthChar(const string& s, long long k) {
    int n = (int)s.size(), i = 0;
    while (i < n) {
        char ch = s[i];
        int j = i + 1;
        long long num = 0;
        while (j < n && isdigit((unsigned char)s[j])) num = num * 10 + (s[j++] - '0');
        if (k < num) return ch;
        k -= num;
        i = j;
    }
    return '?';
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        long long k;
        cin >> s >> k;
        cout << kthChar(s, k) << '\n';
    }
    return 0;
}
