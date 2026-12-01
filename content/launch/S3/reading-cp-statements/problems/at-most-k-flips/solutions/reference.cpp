#include <bits/stdc++.h>
using namespace std;

// Two pointers: the window s[left..right] holds at most k zeros. Each pointer only moves
// right, so a test costs O(n), and all tests together O(sum of n).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n, k;
        string s;
        cin >> n >> k >> s;
        int best = 0, zeros = 0, left = 0;
        for (int right = 0; right < n; right++) {
            if (s[right] == '0') zeros++;
            while (zeros > k) {
                if (s[left] == '0') zeros--;
                left++;
            }
            if (right - left + 1 > best) {
                best = right - left + 1;                                       // viz: grow
            }
        }
        out += to_string(best) + "\n";                                         // viz: answer
    }
    cout << out;
    return 0;
}
