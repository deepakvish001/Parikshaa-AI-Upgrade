#include <bits/stdc++.h>
using namespace std;

// One left-to-right pass with a stack: whenever the top is a and the next dot is b, the pair
// "ab" is removed. Returns the number of pairs removed; s keeps the dots that are left.
long long removePairs(string& s, char a, char b) {
    string stack;
    long long removed = 0;
    for (char c : s) {
        if (!stack.empty() && stack.back() == a && c == b) {
            stack.pop_back();
            removed++;  // viz: match
        } else {
            stack.push_back(c);
        }
    }
    s = stack;
    return removed;
}

// Remove the pair that pays more first, then the other pair from what is left.
long long bestPoints(string s, long long x, long long y) {
    long long total;
    if (x >= y) {
        long long k1 = removePairs(s, 'R', 'G');
        long long k2 = removePairs(s, 'G', 'R');
        total = k1 * x + k2 * y;  // viz: total
    } else {
        long long k1 = removePairs(s, 'G', 'R');
        long long k2 = removePairs(s, 'R', 'G');
        total = k1 * y + k2 * x;  // viz: total
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x, y;
    string s;
    cin >> x >> y >> s;
    cout << bestPoints(s, x, y) << "\n";
    return 0;
}
