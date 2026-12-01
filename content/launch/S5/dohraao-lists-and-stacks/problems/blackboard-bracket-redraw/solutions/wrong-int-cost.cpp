#include <bits/stdc++.h>
using namespace std;

// Mistake: the costs and counts are int, so b * count is computed in int and wraps when the total
// passes 2^31 - 1 (it can reach 4 * 10^14).
long long minRedrawTime(const string& s, int a, int b) {
    if (s.size() % 2 == 1) return -1;
    int waiting = 0, lonely = 0;
    for (char ch : s) {
        if (ch == '(') waiting++;
        else if (waiting > 0) waiting--;
        else lonely++;
    }
    int total = b * ((lonely + 1) / 2) + a * ((waiting + 1) / 2);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int a, b;
        string s;
        cin >> a >> b >> s;
        out += to_string(minRedrawTime(s, a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
