#include <bits/stdc++.h>
using namespace std;

// Mistake: the slide loop stops at i < n - 1, so the window that ends on the last plank is never
// counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int w = 0;
    for (int i = 0; i < k; i++)
        if (s[i] == 'W') w++;
    int best = w;
    for (int i = k; i < n - 1; i++) {
        w += (s[i] == 'W') - (s[i - k] == 'W');
        if (w < best) best = w;
    }
    cout << best << "\n";
    return 0;
}
