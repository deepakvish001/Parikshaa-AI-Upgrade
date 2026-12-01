#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // Correct but slow: every press really flips its k lamps, O(n * k).
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == '0') {
            if (i + k > n) {
                presses = -1;
                break;
            }
            presses++;
            for (int j = i; j < i + k; j++) s[j] = (s[j] == '0') ? '1' : '0';
        }
    }
    cout << presses << '\n';
    return 0;
}
