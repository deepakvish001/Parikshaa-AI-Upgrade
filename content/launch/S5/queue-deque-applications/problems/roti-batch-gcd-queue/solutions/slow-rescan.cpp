#include <bits/stdc++.h>
using namespace std;

// Slow idea: a deque of batches, and every question walks the whole line to compute the gcd.
// Correct, but O(n) per question: about 2.4 * 10^9 gcd steps on the anti tests.
deque<long long> line;

long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "+") {
            long long x;
            cin >> x;
            line.push_back(x);
        } else if (op == "-") {
            if (line.empty()) out += "EMPTY\n";
            else {
                out += to_string(line.front()) + "\n";
                line.pop_front();
            }
        } else {
            long long g = 0;
            for (long long x : line) g = gcdOf(g, x);
            out += to_string(g) + "\n";
        }
    }
    cout << out;
    return 0;
}
