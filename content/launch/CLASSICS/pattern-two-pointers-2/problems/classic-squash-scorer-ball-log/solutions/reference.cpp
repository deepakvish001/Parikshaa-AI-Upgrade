#include <bits/stdc++.h>
using namespace std;

// Change chars in place and return the new length.
int squash(vector<char>& chars) {
    int n = chars.size();
    int write = 0;
    int read = 0;
    while (read < n) {
        int end = read;
        while (end < n && chars[end] == chars[read]) end++;
        int run = end - read;
        chars[write] = chars[read];  // viz: put
        write++;
        if (run > 1) {
            for (char digit : to_string(run)) chars[write++] = digit;
        }
        read = end;
    }
    return write;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<char> chars(s.begin(), s.end());
    int length = squash(chars);
    cout << length << '\n' << string(chars.begin(), chars.begin() + length) << '\n';
    return 0;
}
