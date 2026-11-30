#include <bits/stdc++.h>
using namespace std;

// One template, two types. The compiler writes bigger<long long> and bigger<string> for us.
// T only needs operator<. Both copies are as fast as hand-written functions.
template <typename T>
T bigger(const T& a, const T& b) {
    if (a < b) {
        return b;                                   // viz: second
    }
    return a;                                       // viz: first
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        string kind, x, y;
        cin >> kind >> x >> y;
        string best;
        if (kind == "num") {
            long long a = stoll(x), b = stoll(y);   // viz: num
            best = to_string(bigger(a, b));         // |x|, |y| <= 10^18 fit in long long
        } else {
            string a = x, b = y;                    // viz: word
            best = bigger(a, b);                    // string < is dictionary order
        }
        out += best;                                // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
