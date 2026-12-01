#include <bits/stdc++.h>
using namespace std;

// std::string += appends in place (amortised O(1) per character), so building the line is O(total length).
// The separator goes before every number except the first, so there is never a trailing ", ".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string line;
    line.reserve(8 * n + 8);
    for (int i = 1; i <= n; i++) {
        if (i > 1) line += ", ";
        line += to_string(i);              // viz: piece
    }
    line += '\n';                          // viz: done
    cout << line;
    return 0;
}
