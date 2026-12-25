#include <bits/stdc++.h>
using namespace std;

// Return the two rows.
pair<string, string> cardRows(int k, const string& fixed) {
    string first(1, fixed[0]), second(1, fixed[0]);
    for (int i = 1; i <= k; i++) {
        string other = second;
        for (char& c : other) c = c == 'R' ? 'B' : 'R';  // viz: turned
        string plain = first + second, turned = first + other;
        if (second[0] == fixed[i]) {
            first = plain, second = turned;  // viz: keep
        } else {
            first = turned, second = plain;  // viz: swap
        }
    }
    return {first, second};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string fixed;
    cin >> k >> fixed;
    auto rows = cardRows(k, fixed);
    cout << rows.first << '\n' << rows.second << '\n';
    return 0;
}
