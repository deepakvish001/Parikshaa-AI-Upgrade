#include <bits/stdc++.h>
using namespace std;

int paintFrom(int pos, const string& colours, const string& pattern, string& cur, string& lines) {
    int n = pattern.size();
    if (pos == n) {
        lines += cur;
        lines += '\n';
        return 1;
    }
    int ways = 0;
    // Wrong: every stall tries every colour, so a pre-coloured stall gets painted over.
    for (char x : colours) {
        if (pos > 0 && cur[pos - 1] == x) continue;
        cur.push_back(x);
        ways += paintFrom(pos + 1, colours, pattern, cur, lines);
        cur.pop_back();
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    string colours, pattern;
    cin >> n >> c >> colours >> pattern;
    string cur, lines;
    int count = paintFrom(0, colours, pattern, cur, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
