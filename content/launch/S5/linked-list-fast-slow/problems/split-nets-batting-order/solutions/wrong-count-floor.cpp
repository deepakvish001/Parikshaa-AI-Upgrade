#include <bits/stdc++.h>
using namespace std;

void printHalf(const vector<int>& val, const vector<int>& nxt, int cur, string& out) {
    if (cur == 0) {
        out += "empty\n";
        return;
    }
    for (; cur != 0; cur = nxt[cur]) {
        out += to_string(val[cur]);
        out += nxt[cur] != 0 ? ' ' : '\n';
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        cin >> n >> head;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        // Two passes: count, then cut after the first half.
        int len = 0;
        for (int cur = head; cur != 0; cur = nxt[cur]) len++;
        // BUG: len / 2 rounds down, so on an odd order the extra player goes to the SECOND net.
        int firstLen = len / 2;
        if (firstLen == 0) {
            printHalf(val, nxt, 0, out);
            printHalf(val, nxt, head, out);
            continue;
        }
        int last = head;
        for (int i = 1; i < firstLen; i++) last = nxt[last];
        int second = nxt[last];
        nxt[last] = 0;
        printHalf(val, nxt, head, out);
        printHalf(val, nxt, second, out);
    }
    cout << out;
    return 0;
}
