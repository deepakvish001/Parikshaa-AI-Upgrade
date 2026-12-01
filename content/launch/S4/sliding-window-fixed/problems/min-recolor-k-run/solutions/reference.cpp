#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // Count the white planks in the first window, planks 0 .. k - 1 (0-based).
    int w = 0;
    for (int i = 0; i < k; i++)
        if (s[i] == 'W') w++;
    int best = w;  // viz: first
    // Slide: at index i, plank i comes in and plank i - k goes out. The window is now i - k + 1 .. i.
    for (int i = k; i < n; i++) {
        w += (s[i] == 'W') - (s[i - k] == 'W');  // viz: slide
        if (w < best) {
            best = w;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
