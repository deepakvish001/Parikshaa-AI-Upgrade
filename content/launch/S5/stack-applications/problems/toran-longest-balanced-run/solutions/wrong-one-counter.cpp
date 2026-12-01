#include <bits/stdc++.h>
using namespace std;

// WRONG: the two-counter trick that works for one kind of bracket. It counts openers and closers of
// any kind, so "(]" or "([)]" look balanced: the kinds are never compared.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s, out;
    while (t--) {
        cin >> s;
        int n = s.size(), best = 0, start = 0;
        int open = 0, close = 0;
        for (int i = 0; i < n; i++) {  // left to right
            if (s[i] == '(' || s[i] == '[' || s[i] == '{') open++;
            else close++;
            if (open == close) {
                int len = 2 * close;
                int st = i - len + 2;
                if (len > best || (len == best && st < start)) best = len, start = st;
            } else if (close > open) open = close = 0;
        }
        open = close = 0;
        for (int i = n - 1; i >= 0; i--) {  // right to left
            if (s[i] == '(' || s[i] == '[' || s[i] == '{') open++;
            else close++;
            if (open == close) {
                int len = 2 * open;
                int st = i + 1;
                if (len > best || (len == best && st < start)) best = len, start = st;
            } else if (open > close) open = close = 0;
        }
        out += to_string(best) + " " + to_string(start) + "\n";
    }
    cout << out;
    return 0;
}
